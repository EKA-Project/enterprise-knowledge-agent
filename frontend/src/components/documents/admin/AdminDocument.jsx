import PageHero from '../../common/PageHero.jsx';
import { IngestDocumentButton } from '../../common/Button/ActionButtons.jsx';
import DocumentContent from '../shared/DocumentContent.jsx';
import StorageIndicator from './StorageIndicator.jsx';
import DocumentHealthOverview from './DocumentHealthOverview.jsx';
import useUpload from '../../../hooks/useUpload.js';
import { useDocumentCountText } from '../shared/documentResults.js';
import pageMetadata from '../../../config/pageMetadata.js';
import { useRoleDocuments } from '../shared/roleDocuments.js';
function AdminDocument() {
  const { openUpload, canUpload } = useUpload(); // opens the global upload modal
  const { items } = useRoleDocuments();
  
  // EKA-EDIT: archived rows are not part of the active count
const countText = useDocumentCountText(items.filter((d) => !d.isArchived).length);
  const { documents: documentMeta } = pageMetadata;

  return (
    <>
      {/* Admin header: hero, then storage + ingest button in one row below it */}
      <PageHero
        eyebrow={`Ingestion Repository / ${countText}`}
        title={documentMeta.title}
        description={documentMeta.description}
      />

      <div className="mb-4  flex flex-wrap items-center gap-3">
        <StorageIndicator />

        <IngestDocumentButton
          onClick={openUpload}
          disabled={!canUpload}
          className="ml-auto"
        />
      </div>

      {/* Admin-only document health overview */}
      <DocumentHealthOverview />

      <DocumentContent adminMode />
    </>
  );
}

export default AdminDocument;