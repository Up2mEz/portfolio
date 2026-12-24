import {
  siCplusplus, siFastapi, siFlutter, siGit, siJupyter, siLanggraph, siOpencv, siPython,
  siPytorch, siReact, siScikitlearn, siSpacy, siStreamlit, siTensorflow, siTypescript, siVllm,
} from 'simple-icons';

export type Tool = { name: string; icon?: { path: string; hex: string } };

const logo = (name: string, i: { path: string; hex: string }): Tool => ({ name, icon: { path: i.path, hex: i.hex } });

const registry: Tool[] = [
  logo('Python', siPython),
  logo('C++', siCplusplus),
  logo('PyTorch', siPytorch),
  logo('TensorFlow', siTensorflow),
  logo('scikit-learn', siScikitlearn),
  logo('OpenCV', siOpencv),
  logo('spaCy', siSpacy),
  logo('LangGraph', siLanggraph),
  logo('vLLM', siVllm),
  logo('FastAPI', siFastapi),
  logo('Streamlit', siStreamlit),
  logo('Flutter', siFlutter),
  logo('React', siReact),
  logo('TypeScript', siTypescript),
  logo('Git', siGit),
  logo('Jupyter', siJupyter),
];

const byName = new Map(registry.map((t) => [t.name, t]));

export const getTool = (name: string): Tool => byName.get(name) ?? { name };
/** Tools shown in the marquee under the hero (all appear on the résumé or in a case study). */
export const marqueeTools = registry;
