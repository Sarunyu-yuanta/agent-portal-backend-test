'use strict';

const clients = [
  { name: "Sarunyu Siripat",    tier: "UHNW", aum: "฿ 450M",  cashIdlePct: 18, plYtd: "+12.4%", plPositive: true,  aiScore: 94, healthStatus: "success",    lastContact: "2 days ago",  riskProfile: "Aggressive"   },
  { name: "Malee Pongpipat",    tier: "HNW",  aum: "฿ 180M",  cashIdlePct: 32, plYtd: "-3.1%",  plPositive: false, aiScore: 87, healthStatus: "error",      lastContact: "1 week ago",  riskProfile: "Moderate"     },
  { name: "Pravit Suwannarat",  tier: "HNW",  aum: "฿ 95M",   cashIdlePct: 8,  plYtd: "+7.2%",  plPositive: true,  aiScore: 72, healthStatus: "success",    lastContact: "3 days ago",  riskProfile: "Conservative" },
  { name: "Nattaporn Chaiwong", tier: "UHNW", aum: "฿ 620M",  cashIdlePct: 25, plYtd: "+15.8%", plPositive: true,  aiScore: 91, healthStatus: "hold",       lastContact: "Today",       riskProfile: "Aggressive"   },
  { name: "Wichai Thongkam",    tier: "HNW",  aum: "฿ 130M",  cashIdlePct: 41, plYtd: "-1.5%",  plPositive: false, aiScore: 65, healthStatus: "error",      lastContact: "2 weeks ago", riskProfile: "Moderate"     },
  { name: "Siriporn Ladawan",   tier: "HNW",  aum: "฿ 75M",   cashIdlePct: 12, plYtd: "+4.9%",  plPositive: true,  aiScore: 78, healthStatus: "success",    lastContact: "5 days ago",  riskProfile: "Conservative" },
  { name: "Thanawat Boonmee",   tier: "UHNW", aum: "฿ 890M",  cashIdlePct: 15, plYtd: "+22.1%", plPositive: true,  aiScore: 96, healthStatus: "processing", lastContact: "Yesterday",   riskProfile: "Aggressive"   },
  { name: "Kannika Srisuphan",  tier: "HNW",  aum: "฿ 220M",  cashIdlePct: 28, plYtd: "+6.3%",  plPositive: true,  aiScore: 83, healthStatus: "success",    lastContact: "4 days ago",  riskProfile: "Moderate"     },
];

const nbaActions = [
  { clientId: "1", tier: "UHNW", priority: "HIGH",   priorityVariant: "red",    insight: "฿ 81M idle cash (18% of portfolio) — underperforming by 220bps vs target allocation.",                    aiDraft: "คุณสารัญ สวัสดีครับ ผมสังเกตว่าพอร์ตของคุณมีเงินสด 18% ซึ่งสูงกว่าเป้าหมาย ผมมีโอกาสการลงทุนใน Structured Note ที่น่าสนใจสำหรับคุณครับ", action: "Review & Send",   revenueImpact: "฿ 2.4M est. revenue" },
  { clientId: "2", tier: "HNW",  priority: "HIGH",   priorityVariant: "red",    insight: "KYC expires in 14 days. Portfolio shows -3.1% YTD — review required to prevent suitability breach.",     aiDraft: "คุณมาลี สวัสดีค่ะ ครบกำหนดการต่ออายุ KYC ของคุณในอีก 14 วัน ขอนัดหมายเพื่ออัปเดตข้อมูลและทบทวนพอร์ตครับ",                                                                     action: "Schedule Review", revenueImpact: "Compliance Risk"      },
  { clientId: "4", tier: "UHNW", priority: "MEDIUM", priorityVariant: "yellow", insight: "New Structured Note (6-month tenor, 8.5% p.a.) — AI matched 3 UHNW clients. Best fit: Nattaporn.",       aiDraft: "คุณณัฐพร สวัสดีครับ มี Structured Note รุ่นใหม่ที่ตรงกับ Risk Profile ของคุณมาก โอกาสดีที่หาได้ยากครับ",                                                                         action: "Pitch Product",   revenueImpact: "฿ 1.8M est. revenue" },
  { clientId: "5", tier: "HNW",  priority: "LOW",    priorityVariant: "blue",   insight: "No contact in 14 days. Engagement score dropped 22 points. Re-engage with market update.",               aiDraft: "คุณวิชัย สวัสดีครับ ตลาดหุ้นไทยมีสัญญาณน่าสนใจสัปดาห์นี้ อยากนัดคุยเพื่ออัปเดตสถานการณ์ครับ",                                                                                 action: "Re-engage",       revenueImpact: "฿ 0.5M est. revenue" },
];

const pipelineDeals = [
  { clientId: "1", product: "Structured Note",    dealSize: "฿ 50M",  probability: 85, stage: "Proposed",    daysInStage: 5,  stalled: false },
  { clientId: "4", product: "Global Equity Fund", dealSize: "฿ 120M", probability: 72, stage: "Under Review", daysInStage: 12, stalled: false },
  { clientId: "7", product: "Bond Portfolio",     dealSize: "฿ 200M", probability: 91, stage: "Negotiation",  daysInStage: 8,  stalled: false },
  { clientId: "8", product: "DCA Equity Fund",    dealSize: "฿ 30M",  probability: 45, stage: "Qualified",    daysInStage: 3,  stalled: false },
  { clientId: "3", product: "REITs",              dealSize: "฿ 25M",  probability: 60, stage: "Proposed",     daysInStage: 18, stalled: true  },
  { clientId: "6", product: "Fixed Income",       dealSize: "฿ 40M",  probability: 78, stage: "Under Review", daysInStage: 7,  stalled: false },
  { clientId: "2", product: "Structured Note",    dealSize: "฿ 60M",  probability: 55, stage: "Qualified",    daysInStage: 2,  stalled: false },
  { clientId: "5", product: "Bond",               dealSize: "฿ 45M",  probability: 30, stage: "Qualified",    daysInStage: 25, stalled: true  },
  { clientId: "7", product: "Hedge Fund",         dealSize: "฿ 150M", probability: 95, stage: "Closed Won",   daysInStage: 0,  stalled: false },
  { clientId: "1", product: "Private Credit",     dealSize: "฿ 80M",  probability: 0,  stage: "Closed Lost",  daysInStage: 0,  stalled: false },
];

const miniKanbans = [
  { clientId: "1", deal: "Structured Note ฿50M",  stage: "Pitch"        },
  { clientId: "4", deal: "Equity Fund ฿120M",     stage: "Client Review" },
  { clientId: "7", deal: "Bond Portfolio ฿200M",  stage: "Executed"     },
  { clientId: "8", deal: "DCA Fund ฿30M",         stage: "Idea"         },
];

async function seedCollection(strapi, uid, items) {
  const existing = await strapi.entityService.count(uid);
  if (existing > 0) return;
  for (const item of items) {
    await strapi.entityService.create(uid, {
      data: { ...item, publishedAt: new Date() },
    });
  }
  strapi.log.info(`[seed] ${uid} — ${items.length} entries created`);
}

async function setPublicPermissions(strapi) {
  const publicRole = await strapi.entityService.findMany('plugin::users-permissions.role', {
    filters: { type: 'public' },
  });
  if (!publicRole.length) return;

  const actions = ['find', 'findOne'];
  const collections = ['api::client.client', 'api::nba-action.nba-action', 'api::pipeline-deal.pipeline-deal', 'api::mini-kanban.mini-kanban'];

  for (const collection of collections) {
    for (const action of actions) {
      await strapi.entityService.create('plugin::users-permissions.permission', {
        data: {
          action: `${collection}.${action}`,
          role: publicRole[0].id,
          enabled: true,
        },
      }).catch(() => {});
    }
  }
  strapi.log.info('[seed] Public permissions set');
}

module.exports = {
  register() {},

  async bootstrap({ strapi }) {
    await seedCollection(strapi, 'api::client.client',           clients);
    await seedCollection(strapi, 'api::nba-action.nba-action',   nbaActions);
    await seedCollection(strapi, 'api::pipeline-deal.pipeline-deal', pipelineDeals);
    await seedCollection(strapi, 'api::mini-kanban.mini-kanban', miniKanbans);
    await setPublicPermissions(strapi);
  },
};
