// 301 from /page (or /page/) to /page.html
export default (request) => {
  const url = new URL(request.url);
  url.pathname = url.pathname.replace(/\/+$/, "") + ".html";
  return Response.redirect(url.toString(), 301);
};

export const config = { path: [
  "/about",
  "/about/",
  "/contact",
  "/contact/",
  "/privacy",
  "/privacy/",
  "/eight-years-academic-orthopedics",
  "/eight-years-academic-orthopedics/",
  "/joint-preservation-resurfacing-replacement-terms",
  "/joint-preservation-resurfacing-replacement-terms/",
  "/orthopedic-advocacy-involvement",
  "/orthopedic-advocacy-involvement/"
] };
