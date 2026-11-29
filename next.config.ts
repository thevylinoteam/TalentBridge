import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  async rewrites() {
    if (process.env.TALENTBRIDGE_LIVE_BACKEND === "true") return [];
    return {beforeFiles: [
      {source:"/",destination:"/talentbridge/index.html"},
      {source:"/jobs/:path*",destination:"/talentbridge/index.html"},
      {source:"/companies",destination:"/talentbridge/index.html"},
      {source:"/login",destination:"/talentbridge/index.html"},
      {source:"/register",destination:"/talentbridge/index.html"},
      {source:"/dashboard/:path*",destination:"/talentbridge/index.html"}
    ],afterFiles:[],fallback:[]};
  },
  async headers(){
    if(process.env.TALENTBRIDGE_LIVE_BACKEND === "true") return [];
    return [{source:"/:path*",headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]}];
  }
};
export default nextConfig;
