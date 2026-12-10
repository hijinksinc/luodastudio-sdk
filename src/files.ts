export type FileData =
  | Blob
  | Uint8Array
  | ArrayBuffer
  | string
  | ReadableStream<Uint8Array>
  | AsyncIterable<Uint8Array>;

async function collect(data: ReadableStream<Uint8Array> | AsyncIterable<Uint8Array>): Promise<Blob> {
  const parts: Uint8Array<ArrayBuffer>[] = [];
  if (Symbol.asyncIterator in data) {
    for await (const chunk of data as AsyncIterable<Uint8Array>) parts.push(new Uint8Array(chunk));
  } else {
    const reader = (data as ReadableStream<Uint8Array>).getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(new Uint8Array(value));
    }
  }
  return new Blob(parts);
}

export async function toFile(data: FileData, filename: string, type?: string): Promise<File> {
  let blob: Blob;
  if (data instanceof Blob) blob = data;
  else if (typeof data === "string") blob = new Blob([data]);
  else if (data instanceof ArrayBuffer) blob = new Blob([data]);
  else if (data instanceof Uint8Array) blob = new Blob([new Uint8Array(data)]);
  else blob = await collect(data);
  return new File([blob], filename, { type: type ?? blob.type });
}
