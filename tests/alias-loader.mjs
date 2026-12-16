export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const url = new URL(`../src/${specifier.slice(2)}`, import.meta.url);
    return nextResolve(`${url.href}.ts`, context);
  }

  return nextResolve(specifier, context);
}
