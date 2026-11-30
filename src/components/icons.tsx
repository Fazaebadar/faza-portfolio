import type { IconType } from "react-icons";
import {
  SiPython, SiCplusplus, SiOpenjdk, SiMysql, SiTensorflow, SiPytorch, SiScikitlearn, SiPandas, SiNumpy,
  SiPlotly, SiLangchain, SiStreamlit, SiFlask, SiDocker, SiGithub, SiGit, SiJupyter, SiGooglecolab,
  SiPycharm, SiOpencv, SiKaggle, SiHuggingface, SiNextdotjs, SiTypescript, SiSolidity, SiSqlite,
  SiGithubactions, SiKeras, SiYolo, SiThreedotjs, SiFastapi, SiPydantic, SiPostman, SiLeetcode,
} from "react-icons/si";
import { TbBrandOpenai, TbBrandAws, TbBrandVscode } from "react-icons/tb";
import {
  Workflow, Database, ChartLine, Layers, Network, ScanEye, MessageSquare, Brain, Bot, Sparkles,
  Image as ImageIcon, Search, Wand2, Volume2, Gamepad2, Repeat, Table, Boxes, FileSpreadsheet, Video, Scissors, Type, Gauge,
} from "lucide-react";

type Def = { icon: IconType | React.ComponentType<{ className?: string; style?: React.CSSProperties }>; color: string };

export const techIcons: Record<string, Def> = {
  Python: { icon: SiPython, color: "#3776AB" },
  FastAPI: { icon: SiFastapi, color: "#009688" },
  LeetCode: { icon: SiLeetcode, color: "#FFA116" },
  Pydantic: { icon: SiPydantic, color: "#E92063" },
  Postman: { icon: SiPostman, color: "#FF6C37" },
  "REST APIs": { icon: Network, color: "#38bdf8" },
  "C++": { icon: SiCplusplus, color: "#00599C" },
  Java: { icon: SiOpenjdk, color: "#ED8B00" },
  SQL: { icon: SiMysql, color: "#4479A1" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  Solidity: { icon: SiSolidity, color: "#9ca3af" },
  TensorFlow: { icon: SiTensorflow, color: "#FF6F00" },
  PyTorch: { icon: SiPytorch, color: "#EE4C2C" },
  Keras: { icon: SiKeras, color: "#D00000" },
  "Scikit-learn": { icon: SiScikitlearn, color: "#F7931E" },
  Pandas: { icon: SiPandas, color: "#8b7cf6" },
  NumPy: { icon: SiNumpy, color: "#4DABCF" },
  Plotly: { icon: SiPlotly, color: "#7A76FF" },
  Matplotlib: { icon: ChartLine, color: "#11557C" },
  Seaborn: { icon: Layers, color: "#4C72B0" },
  Excel: { icon: FileSpreadsheet, color: "#217346" },
  "OpenAI GPT": { icon: TbBrandOpenai, color: "#10a37f" },
  LangChain: { icon: SiLangchain, color: "#1C3C3C" },
  Pinecone: { icon: Database, color: "#22c55e" },
  "Hugging Face": { icon: SiHuggingface, color: "#FFD21E" },
  Streamlit: { icon: SiStreamlit, color: "#FF4B4B" },
  Flask: { icon: SiFlask, color: "#9ca3af" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  GitHub: { icon: SiGithub, color: "#a1a1aa" },
  Git: { icon: SiGit, color: "#F05032" },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
  Jupyter: { icon: SiJupyter, color: "#F37626" },
  "Google Colab": { icon: SiGooglecolab, color: "#F9AB00" },
  PyCharm: { icon: SiPycharm, color: "#21D789" },
  "VS Code": { icon: TbBrandVscode, color: "#007ACC" },
  OpenCV: { icon: SiOpencv, color: "#5C3EE8" },
  YOLO: { icon: SiYolo, color: "#00FFFF" },
  Kaggle: { icon: SiKaggle, color: "#20BEFF" },
  "Next.js": { icon: SiNextdotjs, color: "#a1a1aa" },
  SQLite: { icon: SiSqlite, color: "#44A2D6" },
  AWS: { icon: TbBrandAws, color: "#FF9900" },
  "React Three Fiber": { icon: SiThreedotjs, color: "#a1a1aa" },
  n8n: { icon: Workflow, color: "#EA4B71" },
  CNNs: { icon: Network, color: "#f59e0b" },
  LSTMs: { icon: Repeat, color: "#38bdf8" },
  "Transfer Learning": { icon: Boxes, color: "#a855f7" },
  "Deep RL (DQN)": { icon: Gamepad2, color: "#22c55e" },
  "Multi-Agent Systems": { icon: Bot, color: "#f59e0b" },
  RAG: { icon: Search, color: "#f97316" },
  "Prompt Engineering": { icon: Wand2, color: "#ec4899" },
  "Text-to-Speech": { icon: Volume2, color: "#a855f7" },
  "Image Processing": { icon: ImageIcon, color: "#38bdf8" },
  "Object Detection": { icon: ScanEye, color: "#f59e0b" },
  Segmentation: { icon: Scissors, color: "#22c55e" },
  "Video Analysis": { icon: Video, color: "#ef4444" },
  "Text Preprocessing": { icon: Type, color: "#a1a1aa" },
  "Sentiment Analysis": { icon: MessageSquare, color: "#22c55e" },
  "LLM Evaluation": { icon: Gauge, color: "#f59e0b" },
  "Data Tables": { icon: Table, color: "#a1a1aa" },
};

export function TechIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const def = techIcons[name] ?? { icon: Sparkles, color: "#f59e0b" };
  const Icon = def.icon as React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  return <Icon className={className} style={{ color: def.color }} />;
}

export { Brain };
