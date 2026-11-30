import uxuiStudioImg from '../assets/images/uxui_studio_workspace_1795792332409.jpg';
import consultingBoardImg from '../assets/images/consulting_strategy_board_1795792335891.jpg';
import openInnovationImg from '../assets/images/open_innovation_ecosystem_1795792336576.jpg';
import fundingBlueprintImg from '../assets/images/funding_architecture_blueprint_1795792339389.jpg';

/**
 * Centralized static visual & document assets.
 * Generated studio visuals are imported via Vite ES modules so they bundle
 * seamlessly under relative base './' for GitHub Pages.
 * Uploaded user assets reside in /public/assets/aistudio/ and are referenced
 * via relative './assets/aistudio/...' paths for subpath compatibility.
 */
export const VISUAL_ASSETS = {
  profilePhoto: './assets/aistudio/profile_e1fcf0e5.jpg',
  cvPdf: './assets/aistudio/CV_Gustavo_Vilela_1b72c198.pdf',
  favicon: './assets/aistudio/favicon_2724972d.svg',
  uxuiStudio: uxuiStudioImg,
  consultingBoard: consultingBoardImg,
  openInnovation: openInnovationImg,
  fundingBlueprint: fundingBlueprintImg,
} as const;
