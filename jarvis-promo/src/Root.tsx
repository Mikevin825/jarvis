import { Composition } from "remotion";
import { WhatsAppPromo } from "./Composition";
import { JarvisDesktopPromo } from "./JarvisDesktopPromo";
import { JarvisEverydayPromo } from "./JarvisEverydayPromo";
import { JarvisFiveMinPromo } from "./JarvisFiveMinPromo";
import { TOTAL_DURATION_IN_FRAMES } from "./sceneTimeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="JarvisDesktopPromo"
        component={JarvisDesktopPromo}
        durationInFrames={4500}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="JarvisEverydayPromo"
        component={JarvisEverydayPromo}
        durationInFrames={4500}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="JarvisFiveMinPromo"
        component={JarvisFiveMinPromo}
        durationInFrames={TOTAL_DURATION_IN_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WhatsAppPromo"
        component={WhatsAppPromo}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          badge: "Jarvis AI",
          headline: "A voice-first\npersonal assistant.",
          voicePrompt: "Can you check my website and latest YouTube uploads?",
          responseTitle: "Business status report",
          responsePoints: [
            "Website availability and broken pages checked.",
            "Recent YouTube uploads and publishing cadence reviewed.",
            "Background alerts flag changes when something needs attention.",
          ],
          action: "View status report",
          endTagline: "One assistant. Your voice, text, and workday.",
          cta: "Start a conversation",
        }}
      />
    </>
  );
};
