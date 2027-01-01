import type { ImageFigure } from "../../customs/CustomImageModal";
import {
  PUB1_FIG_URL,
  PUB2_FIG_URL,
  PUB2_POSTER_URL,
  PUB2_SLIDES_URL,
  PUB3_POSTER_URL,
  PUB3_REPRESENTATIVE_PIC_V2_URL,
  PUB3_SLIDES_URL,
  PUBLICATION_FIG_ROOT,
  PUB4_FRAMEWORK_URL,
  PUB4_POSTER_URL,
} from "../../DATA/Public_URL";

type TPublicationAuthor = {
  name: string;
  withStar?: boolean;
  url?: string;
  isMe?: boolean;
};

export type TPublicationContent = {
  id: number;
  title: string;
  author: TPublicationAuthor[];
  status: string;
  highlight?: string;
  description: string;
  imgURL: string;
  imgAlt?: string;
  imgModalURL?: string;
  methodFigures?: ImageFigure[];
  hpURL?: string;
  slideURL?: string;
  posterURL?: string;
  url: string;
  abstract: string;
  frameworkDescription?: string;
  mainResultDescription?: string;
  supResultDescription?: string;
  BibTeX?: string;
  publicationType: string;
};

export const JunyoungKim: TPublicationAuthor = {
  name: "Junyoung Kim",
  url: "https://kjyoung.github.io/Homepage/",
  isMe: true,
};

export const JunyoungKimStar = {
  ...JunyoungKim,
  withStar: true,
};

export const JunwonSeo: TPublicationAuthor = {
  name: "Junwon Seo",
  url: "https://junwon.me/",
};

export const MinsikJeon: TPublicationAuthor = {
  name: "Minsik Jeon",
  url: "https://msjeon.me/",
};

export const JunwonSeoStar: TPublicationAuthor = {
  ...JunwonSeo,
  withStar: true,
};

export const JihongMin: TPublicationAuthor = {
  name: "Jihong Min",
};

export const KihoKwak: TPublicationAuthor = {
  name: "Kiho Kwak",
};

export const SunamCho: TPublicationAuthor = {
  name: "Sunam Cho",
};

export const UndergradReviewPaperObj: TPublicationContent = {
  id: 1,
  title: "Analysis of Factors Causing Differences in the Human Hazards of Permetrin",
  author: [JunyoungKim, SunamCho],
  status: "JEAHT, 2020",
  description:
    "We analyzed research papers on the toxicity of permethrin insecticide to point out cautions when utilizing the results of existing toxicity analysis studies.",
  imgURL: PUBLICATION_FIG_ROOT + "Pub1-preview.webp",
  imgModalURL: PUB1_FIG_URL,
  url: "https://www.jeaht.org/upload/pdf/jeaht-23-4-171.pdf",
  abstract: "",
  publicationType: "Domestic Journal",
};

export const EvSemMapObj: TPublicationContent = {
  id: 2,
  title: "Evidential Semantic Mapping in Off-road Environments with Uncertainty-aware Bayesian Kernel Inference",
  author: [JunyoungKimStar, JunwonSeoStar, JihongMin],
  status: "IROS, 2024",
  highlight: "Best Cognitive Robotics Paper Finalist · 4/1,587\u00a0(0.25%)",
  description:
    "Uncertainty-aware semantic BKI mapping framework for robust deployments in off-road environments using Evidential Deep Learning.",
  imgURL: PUBLICATION_FIG_ROOT + "Pub2-preview.webp",
  imgModalURL: PUB2_FIG_URL,
  slideURL: PUB2_SLIDES_URL,
  posterURL: PUB2_POSTER_URL,
  hpURL: "/Projects/Evidential-Semantic-Mapping",
  url: "https://arxiv.org/abs/2403.14138",
  abstract:
    "Robotic mapping with Bayesian Kernel Inference (BKI) has shown promise in creating semantic maps by effectively leveraging local spatial information. However, existing semantic mapping methods face challenges in constructing reliable maps in unstructured outdoor scenarios due to unreliable semantic predictions. To address this issue, we propose an evidential semantic mapping, which can enhance reliability in perceptually challenging off-road environments. We integrate Evidential Deep Learning into the semantic segmentation network to obtain the uncertainty estimate of semantic prediction. Subsequently, this semantic uncertainty is incorporated into an uncertainty-aware BKI, tailored to prioritize more confident semantic predictions when accumulating semantic information. By adaptively handling semantic uncertainties, the proposed framework constructs robust representations of the surroundings even in previously unseen environments. Comprehensive experiments across various off-road datasets demonstrate that our framework enhances accuracy and robustness, consistently outperforming existing methods in scenes with high perceptual uncertainties.",
  frameworkDescription:
    "Overview pipeline of our uncertainty-aware semantic BKI framework. With an evidential segmentation network trained by EDL, input data is processed to derive continuous semantic probability and uncertainty. These 3D semantic points are then integrated into the semantic map through Bayesian updates using the uncertainty-aware BKI, resulting in a dependable semantic map and variance map in uncertain off-road environments.",
  mainResultDescription:
    "Qualitative results of 3D semantic mapping methods. Compared to others, our method generates reliable and accurate maps that preserve semantic details while excluding noisy predictions. In RELLIS-3D, only our method reconstructs grass consistently (First row), and dirt roads and puddles in detail (Second row). In our OffRoad dataset, our method accurately reconstructs the boundaries of unpaved roads, grass, and vegetation, compared to others.",
  supResultDescription:
    "Zero-shot semantic mapping results on our OffRoad dataset using a semantic segmentation network pre-trained on RUGD. Our method robustly constructs semantic maps despite prediction uncertainties in unseen environments, whereas other methods struggle to produce clear maps.",
  BibTeX: `@inproceedings{kim2024evidential,
        author={Kim, Junyoung and Seo, Junwon and Min, Jihong},
        booktitle={2024 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)}, 
        title={Evidential Semantic Mapping in Off-road Environments with Uncertainty-aware Bayesian Kernel Inference}, 
        year={2024},
        pages={1420-1427},
        doi={10.1109/IROS58592.2024.10802766}
}`,
  publicationType: "Conference",
};

export const DSTEvSemMapObj: TPublicationContent = {
  id: 3,
  title: "Uncertainty-aware Semantic Mapping in Off-road Environments with Dempster-Shafer Theory of Evidence",
  author: [JunyoungKim, JunwonSeo],
  status: "ICRA Workshop, 2024",
  highlight: "Spotlight Talk · 4/22 (18%)",
  description: "Fully Evidential Semantic Mapping framework for inherent integration of semantic uncertainty.",
  imgURL: PUBLICATION_FIG_ROOT + "Pub3-preview.webp",
  imgModalURL: PUB3_REPRESENTATIVE_PIC_V2_URL,
  hpURL: "/Projects/Fully-Evidential-Semantic-Mapping",
  slideURL: PUB3_SLIDES_URL,
  posterURL: PUB3_POSTER_URL,
  url: "https://arxiv.org/abs/2405.06265",
  abstract:
    "Semantic mapping with Bayesian Kernel Inference (BKI) has shown promise in providing a richer understanding of environments by effectively leveraging local spatial information. However, existing methods face challenges in constructing accurate semantic maps or reliable uncertainty maps in perceptually challenging environments due to unreliable semantic predictions. To address this issue, we propose an evidential semantic mapping framework, which integrates the evidential reasoning of Dempster-Shafer Theory of Evidence (DST) into the entire mapping pipeline by adopting Evidential Deep Learning (EDL) and Dempster's rule of combination. Additionally, the extended belief is devised to incorporate local spatial information based on their uncertainty during the mapping process. Comprehensive experiments across various off-road datasets demonstrate that our framework enhances the reliability of uncertainty maps, consistently outperforming existing methods in scenes with high perceptual uncertainties while showing semantic accuracy comparable to the best-performing semantic mapping techniques.",
  frameworkDescription:
    "Overview pipeline of our uncertainty-aware semantic BKI framework. With an evidential segmentation network trained by EDL, input data is processed to derive continuous semantic probability and uncertainty. 3D evidential points are then integrated into the semantic map through extended Dempster's Combination Rule to enable continuous semantic mapping, resulting in a dependable semantic map and uncertainty map in uncertain off-road environments.",
  mainResultDescription:
    "Qualitative results (Semantic Map) of 3D semantic mapping methods. Compared to others, our methods (EBS and Ours) generate accurate maps that preserve semantic details while excluding noisy predictions.",
  supResultDescription:
    "Qualitative results (Uncertainty Map) of 3D semantic mapping methods. Compared to others, our method generates the most well-estimated uncertainty values.",
  BibTeX: `@inproceedings{kim2024uncertaintyaware,
        title={Uncertainty-aware Semantic Mapping in Off-road Environments with Dempster-Shafer Theory of Evidence},
        author={Junyoung Kim and Junwon Seo},
        booktitle={ICRA 2024 Workshop on Resilient Off-road Autonomy},
        year={2024},
        url={https://openreview.net/forum?id=FApp8pBo3J}
}`,
  publicationType: "Workshop",
};

export const GaussianMapObj: TPublicationContent = {
  id: 4,
  title: "E2-BKI: Evidential Ellipsoidal Bayesian Kernel Inference for Uncertainty-aware Gaussian Semantic Mapping",
  author: [JunyoungKim, MinsikJeon, JihongMin, KihoKwak, JunwonSeo],
  status: "RA-L, 2026",
  description:
    "Evidential fusion of anisotropic Gaussians with an uncertainty-aware (ellipsoidal) BKI, yielding continuous, geometry-aligned and calibrated 3D semantic maps.",
  imgURL: PUBLICATION_FIG_ROOT + "Pub4-preview.webp",
  imgModalURL: PUB4_FRAMEWORK_URL,
  hpURL: "/Projects/E2-BKI",
  slideURL: "",
  posterURL: PUB4_POSTER_URL,
  url: "",
  abstract:
    "Semantic mapping aims to construct a 3D semantic representation of the environment, providing essential knowledge for robots operating in complex outdoor settings. While Bayesian Kernel Inference (BKI) addresses discontinuities of map inference from sparse sensor data, existing semantic mapping methods suffer from various sources of uncertainties in challenging outdoor environments. To address these issues, we propose an uncertainty-aware semantic mapping framework that handles multiple sources of uncertainties, which significantly degrade mapping performance. Our method estimates uncertainties in semantic predictions using Evidential Deep Learning and incorporates them into BKI for robust semantic inference. It further aggregates noisy observations into coherent Gaussian representations to mitigate the impact of unreliable points, while employing geometry-aligned kernels that adapt to complex scene structures. These Gaussian primitives effectively fuse local geometric and semantic information, enabling robust, uncertainty-aware mapping in complex outdoor scenarios. Comprehensive evaluation across diverse off-road and urban outdoor environments demonstrates consistent improvements in mapping quality, uncertainty calibration, representational flexibility, and robustness, while maintaining real-time efficiency.",
  frameworkDescription:
    "**Overview of semantic mapping with E2-BKI.** Given evidential points with semantic probability and uncertainty, our method operates via three key stages: (1) **Gaussian Initialization** aggregates points into anisotropic Gaussian primitives encoding local information; (2) **Gaussian Refinement** merges spatially coherent primitives and prunes unreliable primitives; and (3) **Evidential Ellipsoidal BKI** performs uncertainty-aware semantic mapping using Gaussian primitives.",
  mainResultDescription: "",
  supResultDescription: "",
  BibTeX: `@article{kim2025e2bki,
      title={E2-BKI: Evidential Ellipsoidal Bayesian Kernel Inference for Uncertainty-aware Gaussian Semantic Mapping}, 
      author={Junyoung Kim and Minsik Jeon and Jihong Min and Kiho Kwak and Junwon Seo},
      year={2025},
      eprint={2509.11964},
      archivePrefix={arXiv},
      primaryClass={cs.RO},
      url={https://arxiv.org/abs/2509.11964}, 
}`,
  publicationType: "Journal",
};

const foveaNavArchitecture: ImageFigure = {
  label: "Architecture",
  src: PUBLICATION_FIG_ROOT + "FoveaNav-framework.webp",
  alt: "The fovea policy selects a gaze point. A Gaussian centered on that point reweights the navigation transformer’s attention.",
  caption: "Figure 2. The robot learns where to look by predicting expert paths. It gives more weight to the selected region while still using the full camera view to plan its route.",
};

export const FoveaNavObj: TPublicationContent = {
  id: 5,
  title: "Learning Task-Relevant Gaze for Robust Visual Navigation",
  author: [
    { name: "Seongjun Bae" },
    JunyoungKim,
    { name: "Seongil Hong", url: "https://scholar.google.com/citations?hl=en&user=7z5V0LgAAAAJ" },
    { name: "Jungill Kang", url: "https://jgkang1210.github.io/" },
  ],
  status: "arXiv 2026 (submitted)",
  publicationType: "Preprint",
  description:
    "FoveaNav learns where to look from expert paths without human gaze labels. It achieved 90–100% success across four navigation tasks under unfamiliar visual conditions.",
  imgURL: foveaNavArchitecture.src,
  imgAlt: foveaNavArchitecture.alt,
  methodFigures: [
    foveaNavArchitecture,
    {
      label: "Gaze in motion",
      src: PUBLICATION_FIG_ROOT + "FoveaNav-gaze.webp",
      alt: "Eight camera frames show the robot shifting its gaze between an orange barrier and the opening beside it.",
      caption: "Figure 13. The warm glow shows where the robot looks as it steers around the barrier. Its gaze shifts between the obstacle’s edge and the gap ahead.",
    },
  ],
  hpURL: "https://foveanav.github.io/",
  url: "https://arxiv.org/abs/2612.42457",
  abstract: "",
};

export const publications = [FoveaNavObj, GaussianMapObj, DSTEvSemMapObj, EvSemMapObj, UndergradReviewPaperObj];
export const selectedPublications = [FoveaNavObj, GaussianMapObj, EvSemMapObj];
