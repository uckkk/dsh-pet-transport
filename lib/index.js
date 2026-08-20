import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "宠物托运";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "pet_transport",
    description: "宠物托运：按参数返回宠物出行寄养方案。",
    parameters: {"method":{"type":"string","description":"方式（飞机/高铁或动车/长途汽车/自驾/同城闪送），默认飞机"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const method = a.method || "飞机";
  const rows = {
    "飞机": { need: ["航司批准航空箱", "动物检疫证明（当地检疫站）", "提前预订有氧舱"], tip: "春秋温度适宜托运，夏季高温航司可能拒运" },
    "高铁/动车": { need: ["宠物箱（符合尺寸）", "免疫证明", "部分线路禁运"], tip: "高铁托运需提前申请，导盲犬除外" },
    "长途汽车": { need: ["宠物箱", "部分公司禁带", "提前电话确认"], tip: "长途客运对宠物政策不一，务必确认" },
    "自驾": { need: ["宠物安全带/航空箱", "备水", "防晕车药（兽医开）"], tip: "自驾最灵活，注意车内温度" },
    "同城闪送": { need: ["宠物专送服务", "航空箱", "地址交接"], tip: "选择正规宠物专送，勿用普通快递" },
  };
  const r = rows[method] || rows["飞机"];
  return { output: { method, need: r.need, tip: r.tip, note: "托运铁律：航空箱要够大（站立转身）、垫尿垫、箱内勿放食水（颠簸洒）、贴标签。" } };
})(args),
  }));
}

export { apply, inject, name };
