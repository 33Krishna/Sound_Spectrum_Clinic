import { InfoFrame } from "../components/InfoFrame";
import { PageBanner } from "../components/PageBanner";
import { Questions } from "./Questions";
export const metadata = { title: "Hearing Aid FAQs | Sound Spectrum" };
export default function FAQPage() {
  return (
    <InfoFrame>
      <PageBanner
        title={
          <>
            Hearing Aid Questions,
            <br />
            Answered
          </>
        }
      >
        Explore hearing aid styles, prices, trials and aftercare at Sound
        Spectrum in Bhubaneswar and Nimapada.
      </PageBanner>
      <Questions />
    </InfoFrame>
  );
}
