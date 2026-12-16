import type { SectionProps } from '../types'
import Navbar from './Navbar'
import Hero from './Hero'
import GetToKnowMe from './GetToKnowMe'
import Skills from './Skills'
import Services from './Services'
import Projects from './Projects'
import Experience from './Experiences'
import Education from './Education'
import InquiryForm from './InquiryForm'
import Footer from './Footer'

export default function CorporateClean({ data }: { data: SectionProps['data'] }) {
  const accent = data.settings.primaryColor || '#7C8066'

  return (
    <div
      className="min-h-screen bg-white text-[#1C1917]"
      style={{
        fontFamily: data.settings.font,
        ['--accent' as any]: accent,
      }}
    >
      <Navbar data={data} accent={accent} />
      <Hero data={data} accent={accent} />
      <GetToKnowMe data={data} accent={accent} />
      <Skills data={data} accent={accent} />
      {data.services?.length > 0 && <Services data={data} accent={accent} />}
      <Projects data={data} accent={accent} />
      <Experience data={data} accent={accent} />
      <Education data={data} accent={accent} />
      <InquiryForm data={data} accent={accent} />
      <Footer data={data} accent={accent} />
    </div>
  )
}