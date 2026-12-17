/**
 * Build flavour. `vite build --mode ipfs` produces the censorship-resistant copy
 * (relative asset paths so it works from any IPFS gateway); the default build is the VPS one.
 */
export const IS_IPFS = import.meta.env.MODE === "ipfs";

export const SITE = {
  name: "Alessandro Cavaliere",
  role: "Blockchain Developer & Cyber Threat Intelligence Analyst",
  ipfsUrl: "https://alessandro-cavaliere.eth.limo",
  ensName: "alessandro-cavaliere.eth",
  // PDF served from /public
  cvUrl: `${import.meta.env.BASE_URL}Alessandro_Cavaliere_CV_EN.pdf`,
  cvFileName: "Alessandro_Cavaliere_CV_EN.pdf",
  linkedin: "https://www.linkedin.com/in/alessandro-cavaliere41/",
  x: "https://x.com/alessandrocav41",
  github: "https://github.com/Alessandro-Cavaliere",
};

export const NAV_ITEMS = [
  { id: "Homepage", label: "Home" },
  { id: "Experiences", label: "Experiences" },
  { id: "Projects", label: "Projects" },
  { id: "ByteTheCookies", label: "Team" },
  { id: "IPFS", label: "IPFS" },
  { id: "Contact", label: "Contact" },
] as const;
