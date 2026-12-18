import { supabase } from "@/lib/supabase";
import InquiryStatus from "@/components/admin/InquiryStatus";
import { isAdmin } from "@/lib/admin-guard";

export const instant = false;

export default async function AdminInquiriesPage() {
  if (!(await isAdmin())) return null;
  const { data: inquiries } = await supabase
    .from("stb_inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-ink">Inquiries</h1>
        <p className="text-ink-soft text-sm mt-1">{inquiries?.length || 0} total</p>
      </div>

      {!inquiries || inquiries.length === 0 ? (
        <p className="text-ink-faint text-sm py-12 text-center border border-line">No inquiries yet.</p>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inq) => (
            <div key={inq.id} className="border border-line p-5 bg-paper-warm/50">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="text-sm text-ink font-medium">{inq.name}</p>
                  <p className="text-xs text-ink-soft">
                    {inq.phone} · {new Date(inq.created_at).toLocaleDateString("en-GB")}
                  </p>
                </div>
                <InquiryStatus id={inq.id} status={inq.status || "new"} />
              </div>
              {inq.event_type && (
                <p className="text-xs text-ink-soft mb-1">
                  <span className="tracking-wider uppercase text-ink-faint">Event:</span> {inq.event_type}
                </p>
              )}
              {inq.event_date && (
                <p className="text-xs text-ink-soft mb-1">
                  <span className="tracking-wider uppercase text-ink-faint">Date:</span> {inq.event_date}
                </p>
              )}
              {inq.message && (
                <p className="text-sm text-ink mt-2 whitespace-pre-wrap">{inq.message}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
