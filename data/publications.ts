export type Publication = {
  slug: string;
  title: string;
  venue?: string;
  year: string;
  authors: string;
  abstract: string;
  href?: string;
};

export const publications: Publication[] = [
  {
    slug: "lightweight-channel-attention",
    title: "Lightweight Channel Attention for Efficient CNNs",
    year: "2026",
    venue: "Preprint · arXiv · cs.CV",
    authors: "Prem Babu Kanaparthi, Tulasi Venkata Sri Varshini Padamata",
    abstract:
      "An empirical study comparing SE, ECA and a lightweight channel attention module (LCA) on ResNet-18 and MobileNetV2 with CIFAR-10, measuring accuracy, FLOPs, parameters and GPU latency.",
    href: "https://arxiv.org/abs/2601.01002",
  },
];
