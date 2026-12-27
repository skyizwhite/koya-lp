export const config = `import { defineConfig, defineSchema } from "koya-ts-sdk";

export default defineConfig({
  schema: defineSchema({
    models: [
      {
        name: "post",
        kind: "list",
        label: "title",
        history: true,
        fields: [
          { name: "title", type: "text", required: true },
          { name: "slug", type: "slug", required: true },
          { name: "cover", type: "media" },
          { name: "excerpt", type: "textarea", maxLength: 200 },
          { name: "body", type: "richtext", required: true },
          { name: "tags", type: "reference", model: "tag", many: true },
        ],
      },
    ],
  }),
});`;

export const read = `import { createClient } from "koya-ts-sdk";
import type { KoyaModels } from "./koya.gen.ts";

const koya = createClient<KoyaModels>({
  baseUrl: process.env.KOYA_URL!,
  space: process.env.KOYA_SPACE!,
  deliveryKey: process.env.KOYA_DELIVERY_KEY!,
});

const { contents } = await koya.getList("post", {
  limit: 10,
  orders: ["-publishedAt"],
  include: ["tags"],
});

contents[0]?.cover?.url;      // string | undefined
contents[0]?.tags?.[0]?.name; // a tag, not an id`;

export const run = `KOYA_SECRET="$(openssl rand -hex 32)"
echo "$KOYA_SECRET"

docker run -d --name koya --restart unless-stopped \\
  -p 3100:3100 \\
  -v koya-data:/data \\
  -e KOYA_SECRET="$KOYA_SECRET" \\
  -e KOYA_BASE_URL=http://localhost:3100 \\
  ghcr.io/skyizwhite/koya:1`;

export const env = `KOYA_URL=http://localhost:3100
KOYA_SPACE=website
KOYA_DELIVERY_KEY=koya_…
KOYA_MANAGEMENT_KEY=koya_mgmt_…`;

export const deploy = `npm install koya-ts-sdk
npm run koya:plan
npm run koya:deploy
npm run koya:types`;
