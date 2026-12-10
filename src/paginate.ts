import type { QueryValue, RequestOptions } from "./transport.js";

export interface PageOptions extends RequestOptions {
  pageSize?: number;
}

export interface PageSpec {
  style: "offset" | "cursor" | "before" | "after";
  items: string | null;
  pageSize: number;
}

function itemsOf(page: unknown, key: string | null): unknown[] {
  const list = key === null ? page : (page as Record<string, unknown> | null)?.[key];
  if (!Array.isArray(list)) throw new TypeError("The API returned a page in a shape the SDK doesn't expect.");
  return list;
}

function lastItem(items: unknown[]): Record<string, unknown> {
  return items[items.length - 1] as Record<string, unknown>;
}

export async function* paginate<T>(
  fetchPage: (page: Record<string, QueryValue>) => Promise<unknown>,
  spec: PageSpec,
  options?: PageOptions,
): AsyncGenerator<T, void, undefined> {
  const pageSize = options?.pageSize ?? spec.pageSize;
  const limit: Record<string, QueryValue> = pageSize > 0 ? { limit: pageSize } : {};
  let offset = 0;
  let cursor: string | null = null;
  for (;;) {
    let page: Record<string, QueryValue>;
    if (spec.style === "offset") page = { ...limit, offset };
    else if (cursor === null) page = { ...limit };
    else page = { ...limit, [spec.style]: cursor };

    const result = await fetchPage(page);
    const items = itemsOf(result, spec.items);
    for (const item of items) yield item as T;

    if (spec.style === "cursor") {
      const next = (result as Record<string, unknown>).nextCursor;
      if (typeof next !== "string" || next === "") return;
      cursor = next;
      continue;
    }
    if (items.length === 0 || (pageSize > 0 && items.length < pageSize)) return;
    if (spec.style === "offset") offset += items.length;
    else if (spec.style === "before") cursor = `${lastItem(items).createdAt}|${lastItem(items).id}`;
    else cursor = String(lastItem(items).id);
  }
}
