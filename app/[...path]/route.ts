/** Sends every former docs, component and account URL to the sunset message. */
export const GET = () =>
  new Response(null, { headers: { Location: "/" }, status: 307 });
