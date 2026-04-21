import { Chapter } from "./Chapter";
import { Ornament } from "./Ornament";

export function Lineage() {
  return (
    <Chapter numeral="II" title="The Lineage">
      <div className="mx-auto max-w-folio">
        <p className="dropcap font-serif text-[19px] md:text-[21px] leading-[1.75] text-parchment-200">
          I started my first company at sixteen — a clothing brand called{" "}
          <em className="text-parchment-100">Supernova Supply Co</em>. By the
          time I was in my early twenties I'd built and run a finance
          community, a social media agency, and an exotic car rental
          operation. None of them were accidents. All of them were lessons.
        </p>

        <div className="my-10 flex justify-center">
          <Ornament variant="mark" />
        </div>

        <p className="font-serif text-[19px] md:text-[21px] leading-[1.75] text-parchment-200">
          Today I am co-founder of two companies.{" "}
          <span className="font-display uppercase tracking-regal text-[17px] md:text-[18px] text-parchment-100">
            Tabula
          </span>{" "}
          is an AI platform built for bankruptcy law firms — it takes a
          process that once consumed four hours of an attorney's labour and
          reduces it to five-and-twenty minutes.{" "}
          <span className="font-display uppercase tracking-regal text-[17px] md:text-[18px] text-parchment-100">
            Cybersphere
          </span>{" "}
          is an AI agency that deploys voice agents and automation systems for
          small businesses, with active clients in the legal trade and beyond.
        </p>

        <div className="my-10 flex justify-center">
          <Ornament variant="mark" />
        </div>

        <p className="font-serif text-[19px] md:text-[21px] leading-[1.75] text-parchment-200">
          I am four-and-twenty, based in New York, and I am{" "}
          <em className="text-parchment-100">genuinely obsessed</em> with
          building software that replaces the most expensive, repetitive
          labour in professional services. We are early. It is moving fast.
          <em className="text-parchment-50"> I would not want to be doing anything else.</em>
        </p>
      </div>
    </Chapter>
  );
}
