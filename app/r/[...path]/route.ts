/** Tells shadcn CLI users why `@framecn/*` installs stopped, instead of serving them HTML. */
export const GET = () =>
  Response.json(
    {
      error: "Gone",
      message:
        "framecn has been sunset. Use snapcn instead: https://snapcn.dev. The final framecn source is at https://github.com/shadcn-labs/framecn/tree/final.",
    },
    { status: 410 }
  );
