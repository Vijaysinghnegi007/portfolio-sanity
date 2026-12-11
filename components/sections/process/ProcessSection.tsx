import Timeline from "@/components/ui/timeline";
import { processItems } from "./process-data";

export default function ProcessSection() {
  return (
    <Timeline
      title="A thoughtful process. A better experience."
      description="I believe great digital experiences are built through a balance of research, creativity, strategy, and technical execution. Here's how I turn an idea into a polished digital product."
      periodLabel="HOW I WORK — FROM IDEA TO LAUNCH"
      items={processItems}
      accentColor="var(--color-primary)"
      imageUrl="https://cdn.21st.dev/assets/mirror/b0/b0c41784074f76ac5fb6b447da87780c901135841317a096241371f24bc13ddd.jpg"
      imageAlt="Creative workspace representing my website design process"
    />
  );
}
