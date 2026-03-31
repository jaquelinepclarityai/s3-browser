import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3";

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: "Invalid JSON" }) };
  }

  const { accessKeyId, secretAccessKey, server, bucket, prefix = "" } = body;

  if (!accessKeyId || !secretAccessKey || !bucket) {
    return { statusCode: 400, body: JSON.stringify({ error: "Missing required fields" }) };
  }

  const endpoint = server ? `https://${server}` : "https://s3.amazonaws.com";

  try {
    const client = new S3Client({
      region: "us-east-1",
      endpoint,
      forcePathStyle: true,
      credentials: { accessKeyId, secretAccessKey },
    });

    const command = new ListObjectsV2Command({
      Bucket: bucket,
      Prefix: prefix,
      Delimiter: "/",
    });

    const data = await client.send(command);

    const folders = (data.CommonPrefixes || []).map((p) => ({
      type: "folder",
      key: p.Prefix,
      name: p.Prefix.replace(prefix, "").replace("/", ""),
    }));

    const files = (data.Contents || [])
      .filter((f) => f.Key !== prefix)
      .map((f) => ({
        type: "file",
        key: f.Key,
        name: f.Key.replace(prefix, ""),
        size: f.Size,
        lastModified: f.LastModified,
      }));

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folders, files, prefix }),
    };
  } catch (err) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: err.message || "Failed to connect to S3" }),
    };
  }
};
