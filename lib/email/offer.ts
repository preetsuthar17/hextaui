import { renderEmail } from "@/lib/email/layout"
import type { ReleaseLinks } from "@/lib/email/release"
import { siteContactEmail, siteName, siteUrl } from "@/lib/site"

const offerCampaign = "solo-49"

function offerEmail(to: string, links: ReleaseLinks) {
  const title = "HextaUI Pro is $49 now"
  return {
    to,
    subject: title,
    reply_to: siteContactEmail,
    ...renderEmail({
      title,
      paragraphs: [
        "Hi,",
        "You signed up for HextaUI a while back but didn’t get Pro, so a quick note: Solo is now $49, down from $79.",
        "It’s one payment for all 55 blocks, plus every one I add later. Chat threads, tool calls, voice and agent steps are in there, with the stop, retry and error states already built.",
        "You can try every block live before you buy. If it doesn’t fit, there’s a 30-day refund, no questions asked.",
        "And if something stopped you from buying, hit reply and tell me. I read every answer.",
        "Preet",
      ],
      links: [
        { label: "Try the blocks", href: `${siteUrl}/blocks` },
        { label: "See pricing", href: `${siteUrl}/pricing` },
      ],
      footer: [
        `You’re getting this because you have a ${siteName} account. `,
        { label: "Unsubscribe", href: links.page },
        " or change it any time in ",
        { label: "your account", href: `${siteUrl}/account` },
        ".",
      ],
    }),
    headers: {
      "List-Unsubscribe": `<${links.oneClick}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  }
}

export { offerCampaign, offerEmail }
