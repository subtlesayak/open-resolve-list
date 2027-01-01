import {setupEvidenceMask,setupExclusions} from '../site/compatibility-evidence.mjs';
import {evidenceCoverage} from '../site/model.mjs';
export function browseEntry(entry){
 const {id,name,creator,url,origin,official,reference,category,kind,tasks,tags,description,access,accessGroup,platforms,recommended,releaseDate,activityDate,stars}=entry;
 const {editions,resolve,architectures,processing,pricing}=entry.requirements;
 const coverage=evidenceCoverage(entry);
 const setupEvidence=setupEvidenceMask(entry);
 const {kind:versionKind,version}=entry.version;
 return {id,name,creator,url,origin,category,kind,tasks,tags,description,access,accessGroup,platforms,releaseDate,activityDate,stars,
  ...(official?{official:true}:{}),
  ...(entry.unavailable?{unavailable:true}:{}),
  ...(recommended?{recommended}:{}),
  ...(reference?{reference}:{}),
  hasUnknownRequirements:entry.unknownFields.length>0,
  ...(setupEvidence?{setupEvidence}:{}),
  ...(Object.keys(setupExclusions(entry)).length?{setupExclusions:setupExclusions(entry)}:{}),
  requirements:{editions,resolve,architectures,processing,pricing},
  version:{kind:versionKind,version:versionKind==='commit'?version.slice(0,12):version},
  coverage:{total:coverage.total,established:coverage.established},
  evidenceLevels:[...new Set(entry.evidence.map(e=>e.level))]};
}
