// global.d.ts

// This declares that any import ending in .css is valid.
declare module '*.css' {
  // We use `Record<string, string>` here because CSS modules export class names as strings.
  const content: Record<string, string>;
  export default content;
}