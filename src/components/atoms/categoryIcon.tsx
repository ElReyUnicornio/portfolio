import { useStore } from "@nanostores/preact";
import { filteredProjects, projectsIndex } from "../../store";
import { useEffect, useState } from "preact/compat";
import AutoIcon from "./autoIcon";

export default function CategoryIcon() {
  const projects = useStore(filteredProjects);
  const index = useStore(projectsIndex);

  const [category, setCategory] = useState(projects[index].category);

  useEffect(() => {
    setCategory(projects[index].category);
  }, [projects, index]);

  return <AutoIcon name={category} />;
}
