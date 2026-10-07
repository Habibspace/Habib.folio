// Permanent, production-ready static assets for all case study pages
// These images are bundled directly by Vite and committed to GitHub for 100% reliable deployment on Vercel.

// Velora Case Study Assets
import veloraCoverHero from '../assets/images/velora_cover_hero.png';
import veloraPackagingSuite from '../assets/images/velora_grid_0.jpg';
import veloraHangTags from '../assets/images/velora_grid_1.jpg';
import veloraLookbookEditorial from '../assets/images/velora_lookbook_editorial.jpg';
import veloraStationeryCollateral from '../assets/images/velora_collateral.jpg';
import veloraCraftsmanship from '../assets/images/velora_craftsmanship.jpg';
import veloraBoutiqueExperience from '../assets/images/velora_boutique_experience.jpg';
import veloraSpatialPresence from '../assets/images/velora_spatial_presence.jpg';
import veloraLogoVariations from '../assets/images/velora_logo_variations.jpg';

// Soulmate Case Study Assets
import soulmateHeroCover from '../assets/images/soulmate_hero_cover.jpg';
import soulmateLogoVariations from '../assets/images/soulmate_logo_variations.jpg';
import soulmateGrid0 from '../assets/images/soulmate_grid_0.jpg';
import soulmateGrid1 from '../assets/images/soulmate_grid_1.jpg';
import soulmateGrid2 from '../assets/images/soulmate_grid_2.jpg';
import soulmateGrid3 from '../assets/images/soulmate_grid_3.jpg';
import soulmateShowcase1 from '../assets/images/soulmate_showcase_1.jpg';
import soulmateShowcase2 from '../assets/images/soulmate_showcase_2.jpg';
import soulmateTwoGrid0 from '../assets/images/soulmate_two_grid_0.jpg';
import soulmateTwoGrid1 from '../assets/images/soulmate_two_grid_1.jpg';
import soulmateShowcase3 from '../assets/images/soulmate_showcase_3.jpg';
import soulmateLogoSvg from '../assets/images/soulmate_logo.svg';

// Furnicom Case Study Assets
import furnicomCoverHero from '../assets/images/furnicom_cover_hero.jpg';
import furnicomHeroUi from '../assets/images/furnicom_hero_ui.jpg';
import furnicomMultiDevices from '../assets/images/furnicom_multi_devices.jpg';
import furnicomMobileScreens from '../assets/images/furnicom_mobile_screens.jpg';
import furnicomElevateSpaceBanner from '../assets/images/furnicom_elevate_space_banner.jpg';
import furnicomProductArmchair from '../assets/images/furnicom_product_armchair.jpg';
import furnicomProductSideboard from '../assets/images/furnicom_product_sideboard.jpg';
import furnicomProductDining from '../assets/images/furnicom_product_dining.jpg';
import furnicomProductSofa from '../assets/images/furnicom_product_sofa.jpg';

export const CASE_STUDY_ASSETS = {
  velora: {
    heroCover: veloraCoverHero,
    logoVariations: veloraLogoVariations,
    packagingSuite: veloraPackagingSuite,
    hangTags: veloraHangTags,
    lookbook: veloraLookbookEditorial,
    collateral: veloraStationeryCollateral,
    stationeryCollateral: veloraStationeryCollateral,
    craftsmanship: veloraCraftsmanship,
    boutiqueExperience: veloraBoutiqueExperience,
    spatialPresence: veloraSpatialPresence,
  },
  soulmate: {
    heroCover: soulmateHeroCover,
    logoVariations: soulmateLogoVariations,
    grid0: soulmateGrid0,
    grid1: soulmateGrid1,
    grid2: soulmateGrid2,
    grid3: soulmateGrid3,
    showcase1: soulmateShowcase1,
    showcase2: soulmateShowcase2,
    twoGrid0: soulmateTwoGrid0,
    twoGrid1: soulmateTwoGrid1,
    showcase3: soulmateShowcase3,
    estateBg: soulmateShowcase1,
    stationerySuite: soulmateGrid0,
    invitationGold: soulmateShowcase2,
    archwaysSignage: soulmateShowcase3,
    logo: soulmateLogoSvg,
  },
  furnicom: {
    coverHero: furnicomCoverHero,
    heroUi: furnicomHeroUi,
    multiDevices: furnicomMultiDevices,
    mobileScreens: furnicomMobileScreens,
    elevateSpaceBanner: furnicomElevateSpaceBanner,
    products: {
      armchair: furnicomProductArmchair,
      sideboard: furnicomProductSideboard,
      dining: furnicomProductDining,
      sofa: furnicomProductSofa,
    },
  },
};
