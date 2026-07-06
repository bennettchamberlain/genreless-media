import { allProjectsQuery } from '@/sanity/lib/queries';
import { sanityFetch } from '@/sanity/lib/live';
import ArchiveTable from './ArchiveTable';
import Footer from '../components/Footer';
import ArchiveHeader from './components/archiveHeader';

export default async function ArchivePage() {
  const { data: projects } = await sanityFetch({ query: allProjectsQuery });
  
  return (
    <>
      <ArchiveHeader />
      <div className="h-20 bg-[#0d0d0d]"></div>
      <div className="h-16 bg-[#0d0d0d]"></div>
      <ArchiveTable projects={projects || []} />
      <Footer backgroundColor="#0d0d0d" textColor="white" />
    </>
  );
}
