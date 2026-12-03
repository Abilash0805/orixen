export default function BrowserMockup() {
  return (
    <div
      role="img"
      aria-label="Example of a clinic website design with a booking button, click-to-call and service listings"
      className="overflow-hidden rounded-2xl border border-line bg-white text-[11px] text-ink shadow-[0_30px_60px_-34px_rgba(17,19,24,0.35)]"
    >
      <div className="flex items-center gap-3 border-b border-line bg-paper px-3 py-2">
        <span className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
        </span>
        <span className="flex-1 truncate rounded-md border border-line bg-white px-2.5 py-1 text-muted">
          cedardental.in
        </span>
      </div>

      <div className="px-5 py-4">
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-semibold text-[#0F5257]">Cedar Dental</span>
          <span className="hidden gap-4 text-muted sm:flex">
            <span>Treatments</span>
            <span>Doctors</span>
            <span>Reviews</span>
            <span>Contact</span>
          </span>
        </div>

        <div className="mt-6 grid items-center gap-5 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#0F5257]/70">Family dental clinic</p>
            <p className="mt-2 text-[20px] font-semibold leading-tight tracking-tight text-ink">
              Unhurried dental care for the whole family
            </p>
            <p className="mt-2 text-muted">Open Monday to Saturday, 9 am to 8 pm. Same-day appointments for pain.</p>
            <div className="mt-4 flex gap-2">
              <span className="rounded-full bg-[#0F5257] px-3 py-1.5 font-medium text-white">Book appointment</span>
              <span className="rounded-full border border-line px-3 py-1.5">Call now</span>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-[#F3F8F7] p-3.5">
            <p className="font-medium text-ink">Book a visit</p>
            <p className="mt-0.5 text-muted">Thursday, 12 Dec</p>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {["10:00", "11:30", "2:00", "4:30", "5:30", "7:00"].map((t, i) => (
                <span
                  key={t}
                  className={`rounded-md border py-1.5 text-center ${
                    i === 4 ? "border-[#0F5257] bg-[#0F5257] text-white" : i === 1 ? "border-line text-muted line-through" : "border-line bg-white"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
            <span className="mt-3 block rounded-md bg-[#0F5257] py-1.5 text-center font-medium text-white">Confirm 5:30 pm</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {["Root canal", "Braces and aligners", "Teeth cleaning"].map((t) => (
            <div key={t} className="rounded-lg border border-line p-2.5">
              <p className="font-medium text-ink">{t}</p>
              <p className="mt-1 text-muted">Learn more</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
