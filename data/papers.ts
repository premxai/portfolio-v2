/**
 * Research papers. Facts checked against the arXiv listing (2601.01002, v1,
 * submitted 2 Jan 2026, cs.CV, 6 pages, 5 figures).
 *
 * The summary is written in plain words, not copied from arXiv. The BibTeX
 * is reconstructed from the listing; arXiv's own export may differ slightly.
 */
export const lcaPaper = {
  slug: "lightweight-channel-attention",
  title: "Lightweight Channel Attention for Efficient CNNs",
  authors: ["Prem Babu Kanaparthi", "Tulasi Venkata Sri Varshini Padamata"],
  arxivId: "2601.01002",
  version: "v1 · 2 Jan 2026",
  arxiv: "https://arxiv.org/abs/2601.01002",
  pdf: "https://arxiv.org/pdf/2601.01002",
  doi: "10.48550/arXiv.2601.01002",
  doiHref: "https://doi.org/10.48550/arXiv.2601.01002",
  cover: "/images/writing/lca-paper.webp",
  summary:
    "An empirical comparison of Squeeze-and-Excitation, Efficient Channel Attention and a proposed Lite Channel Attention module built from adaptive 1D convolutions with grouped operations, on ResNet-18 and MobileNetV2.",
  results: [
    { label: "ResNet-18 · CIFAR-10", value: "94.68% top-1" },
    { label: "MobileNetV2 · CIFAR-10", value: "93.10% top-1" },
    { label: "Length", value: "6 pages · 5 figures" },
  ],
  strip: [
    { label: "Venue", value: "Preprint · arXiv" },
    { label: "Category", value: "cs.CV" },
    { label: "Length", value: "6 pages · 5 figures" },
    { label: "Backbones", value: "ResNet-18 · MobileNetV2" },
    { label: "Dataset", value: "CIFAR-10" },
  ],
  bibtex: `@misc{kanaparthi2026lightweight,
  title  = {Lightweight Channel Attention for Efficient CNNs},
  author = {Kanaparthi, Prem Babu and
            Padamata, Tulasi Venkata Sri Varshini},
  year   = {2026},
  eprint = {2601.01002},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV},
  doi    = {10.48550/arXiv.2601.01002}
}`,
} as const;
