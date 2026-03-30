import { CinematicLanding } from "@/components/cinematic-landing";
import { getFrameManifest } from "@/lib/frame-manifest";
import { siteContent } from "@/lib/site-content";

export default async function Page() {
  const frames = await getFrameManifest();

  return <CinematicLanding frames={frames} content={siteContent} />;
}
