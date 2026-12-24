import { aids, brands } from "../content";
const copy: Record<string, string> = {
  Signia:
    "Compare Styletto and Pure receiver-in-canal designs, Motion behind-the-ear models and compact Silk devices.",
  Phonak:
    "Explore the Audéo, Slim, Sky and Virto families, from slim behind-the-ear designs to custom shells.",
  Widex:
    "Discover the Allure and Moment collections across receiver-in-canal, behind-the-ear and custom styles.",
  Coselgi:
    "Compare compact Mojo custom devices with Effect and rechargeable receiver-in-canal options.",
  Interton:
    "Browse the Move Pro and Presto Pro families, including behind-the-ear and in-the-canal designs.",
  ReSound:
    "Explore Vivia, OMNIA, ONE and Key hearing aids, including discreet in-ear and rechargeable designs.",
  Unitron:
    "Compare the compact Insera B-10 with the Moxi S-R receiver-in-canal design.",
  Vista:
    "See Vista S and Vista V side by side and ask about fitting, controls and care for each model.",
};
export const makers = brands.map((name) => {
  const slug = name.toLowerCase(),
    base = "/images/Brand_Logo/brands-" + slug;
  return {
    name,
    slug,
    href: "/brands/" + slug,
    logo: base + ".webp",
    image: base + "-products.webp",
    description: copy[name],
  };
});
const guidance: Record<string, string> = {
  ric: "A thin wire connects the part behind your ear to a small speaker in your ear canal. At your fitting, you can compare earpiece sizes and check how the device feels with glasses.",
  itc: "The shell follows the shape of your ear and sits partly in the canal. During a trial, check whether you can reach the controls and remove the device comfortably.",
  bte: "Sound travels from the device behind your ear through a tube to an earpiece. At the clinic you can check how the casing sits and practise cleaning the earpiece.",
  cic: "A small shell sits inside your ear canal. Your audiologist can show you how to insert and remove it and explain which controls are available on each model.",
  iic: "This design sits deeper in the ear canal than most custom devices. The fit depends on the shape of your ear, so ask your audiologist to check it before you decide.",
  ite: "This style fills part of the outer ear. The larger shell can leave more room for controls. At a fitting, try adjusting the volume and taking the hearing aid out yourself.",
};
export const styles = aids.map(
  ([code, name, file, description, ...features]) => {
    const slug = file.split("-")[0];
    return {
      slug,
      code,
      type: code.split("/")[0],
      name,
      features,
      href: "/hearing-aids/" + slug,
      image: "/images/catalog/" + file + ".webp",
      description:
        slug === "ric"
          ? "A small speaker sits in your ear canal, connected by a thin wire to a lightweight device behind the ear."
          : description,
      guide: guidance[slug],
    };
  },
);
export type Maker = (typeof makers)[number];
export type Aid = (typeof styles)[number];
export type Open = (title: string, subject: string) => void;
