export type ProductStatus = "coming-soon" | "available" | "sold-out" | "archived";

export interface ProductLink {
  label: string;
  url: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  edition?: string;
  shortDescription: string;
  description: string;
  category: "Software" | "Hardware & Tools" | "Digital Goods" | "Studio Goods";
  price: number | null; // 0 = free, null = unpriced upcoming drop (no fake prices)
  currency: string;
  images: string[];
  status: ProductStatus;
  featured: boolean;
  availability: string;
  externalUrl?: string | null;
  downloadUrl?: string | null; // direct download for an available release
  links?: ProductLink[]; // source, model, docs, etc.
  platform?: string;
  license?: string;
  version?: string;
  specs: { label: string; value: string }[];
  launchPhase: string;
  releaseYear: string;
}

export const products: Product[] = [
  {
    id: "kira-ocr-01",
    slug: "intelligent-ocr",
    name: "Intelligent OCR",
    edition: "Release v1.0",
    shortDescription:
      "A handwriting-to-text desktop app: read a scanned page or photo, correct it in an editable draft, and export a searchable PDF or Word file.",
    description:
      "Intelligent OCR turns handwritten pages into editable text, running entirely on your own machine. Open an image or PDF, let it detect the lines (or adjust the boxes yourself), then review a draft that highlights only the words it is unsure of. Fix anything by hand and export a searchable PDF or a Word document. The recogniser is a fine-tuned TrOCR model that runs offline on the CPU after a one-time download. Free to use for study and research, with the full source and the trained model openly published.",
    category: "Software",
    price: 0, // free
    currency: "USD",
    images: ["/store/ocr-showcase.png", "/store/ocr-review.png", "/store/ocr-start.png"],
    status: "available",
    featured: true,
    availability: "Windows 10 / 11 · 64-bit",
    downloadUrl:
      "https://github.com/akdswordguy/Intelligent-OCR/releases/download/v1.0/IntelligentOCR-v1.0-Windows.zip",
    links: [
      { label: "Source on GitHub", url: "https://github.com/akdswordguy/Intelligent-OCR" },
      { label: "Model on Hugging Face", url: "https://huggingface.co/akdswordguy/intelligent-ocr-v5" },
    ],
    externalUrl: "https://github.com/akdswordguy/Intelligent-OCR",
    platform: "Windows 10 / 11 (64-bit)",
    license: "Free for personal, study & research use (non-commercial)",
    version: "1.0",
    specs: [
      { label: "Platform", value: "Windows 10 / 11 · 64-bit" },
      { label: "Recogniser", value: "Fine-tuned TrOCR · runs offline on CPU" },
      { label: "Accuracy (IAM test)", value: "3.37% CER / 9.27% WER" },
      { label: "Exports", value: "Searchable PDF + Word (.docx)" },
      { label: "First run", value: "Downloads the model once (~1.5 GB), then offline" },
      { label: "License", value: "Free · non-commercial research use" },
    ],
    launchPhase: "Released",
    releaseYear: "2026",
  },
];

export const storeCategories = [
  "All",
  "Software",
  "Hardware & Tools",
  "Digital Goods",
  "Studio Goods",
] as const;
