/**
 * Account: profile, family members, addresses and report uploads.
 *
 * PLACEHOLDERS. Until the account API exists, everything is saved in the browser as on the static site
 * ('yl-user-v1', 'yl-family-v1', 'yl-docs-v1').
 */
import { addrsSet } from '@/lib/booking/rules';
import { docs, family, user } from '@/lib/booking/storage';
import type { ApiResult } from '@/types/api';
import type { Address, Family, FamilyMember, UploadedDoc, User } from '@/types/booking';

const ok = <T>(data: T): ApiResult<T> => ({ ok: true, data });

/**
 * Save the guest's name and email (and keep the rest of the profile).
 * TODO(api): update the profile on the server. Today: saved to the browser.
 */
export async function saveProfile(patch: Partial<User>): Promise<ApiResult<User>> {
  const u = { ...(user.get() as User), ...patch };
  user.set(u);
  return ok(u);
}

/**
 * Save the account holder's date of birth and gender, or the family list.
 * TODO(api): update the family on the server. Today: saved to the browser.
 */
export async function saveFamily(f: Family): Promise<ApiResult<Family>> {
  family.set(f);
  return ok(f);
}

/**
 * Add a family member, or update one (same id).
 * TODO(api): create or update the member on the server. Today: saved to the browser.
 */
export async function saveFamilyMember(p: FamilyMember): Promise<ApiResult<FamilyMember>> {
  const f = family.get();
  const i = f.list.findIndex((x) => x.id === p.id);
  if (i >= 0) f.list[i] = p;
  else f.list.push(p);
  family.set(f);
  return ok(p);
}

/**
 * Remove a family member (their past orders and reports stay).
 * TODO(api): remove the member on the server. Today: removed from the browser.
 */
export async function removeFamilyMember(id: string): Promise<ApiResult<string>> {
  const f = family.get();
  f.list = f.list.filter((m) => m.id !== id);
  family.set(f);
  return ok(id);
}

/**
 * Save the home-collection addresses and the default one.
 * TODO(api): save the addresses on the server. Today: saved to the browser.
 */
export async function saveAddresses(
  list: Address[],
  def: string | null,
): Promise<ApiResult<Address[]>> {
  addrsSet(list, def);
  return ok(list);
}

/**
 * Add previous reports for the physician.
 * TODO(api): upload the files to the report service. Today: only the file name and size are kept in the
 * browser; the file itself is discarded.
 */
export async function uploadPreviousReports(
  pid: string,
  files: File[],
): Promise<ApiResult<UploadedDoc[]>> {
  const D = docs.all();
  const added = files.map((f, j) => ({
    id: 'd' + Date.now().toString(36) + j,
    pid,
    name: f.name,
    size: f.size,
    added: new Date().toISOString(),
  }));
  docs.save([...D, ...added]);
  return ok(added);
}

/**
 * Remove a previous report.
 * TODO(api): delete it on the report service. Today: removed from the browser.
 */
export async function removePreviousReport(id: string): Promise<ApiResult<string>> {
  docs.save(docs.all().filter((d) => d.id !== id));
  return ok(id);
}
