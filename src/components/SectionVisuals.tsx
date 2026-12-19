/**
 * Custom editorial CSS/SVG visual artwork for secondary portfolio items and
 * Android app cards so there are never broken images or generic placeholder boxes.
 */
export function PortfolioArtwork({
  variant,
  title,
}: {
  variant: 'timeline' | 'typography' | 'grades' | 'social';
  title: string;
}) {
  if (variant === 'timeline') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071121] via-[#0B1628] to-[#05080F] p-5"
        aria-label={title}
      >
        <div className="flex items-center justify-between text-[11px] text-[#7A879C]">
          <span>Timeline Sequence</span>
          <span className="tabular-nums text-[#00E5FF]">00:12:08:14</span>
        </div>
        <div className="my-auto flex flex-col gap-2.5">
          {[
            ['w-[84%]', 'bg-[#00A8FF]/70', 'w-[12%]'],
            ['w-[60%]', 'bg-[#00E5FF]/55', 'w-[30%]'],
            ['w-[92%]', 'bg-white/20', 'w-[5%]'],
            ['w-[74%]', 'bg-[#00A8FF]/45', 'w-[18%]'],
          ].map(([w1, c, w2], idx) => (
            <div key={idx} className="flex h-5 items-center gap-2 rounded bg-white/5 px-2">
              <div className={`h-2.5 rounded-sm ${w1} ${c}`} />
              <div className={`h-2.5 rounded-sm bg-white/15 ${w2}`} />
            </div>
          ))}
        </div>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#00A8FF]/60 to-transparent" />
      </div>
    );
  }

  if (variant === 'typography') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-gradient-to-br from-[#05070D] via-[#081529] to-[#040B14] p-6"
        aria-label={title}
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#00A8FF]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-[#00E5FF]/15 blur-3xl" />
        <div className="relative z-10 space-y-2">
          <p className="font-display text-2xl font-bold leading-none tracking-tight text-white sm:text-3xl">
            Motion
          </p>
          <p className="font-display text-2xl font-bold leading-none tracking-tight text-[#00E5FF] sm:text-3xl">
            That Speaks.
          </p>
          <div className="pt-2">
            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#00A8FF] to-[#00E5FF]" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'social') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-[#05070D] via-[#091220] to-[#060B15] p-5"
        aria-label={title}
      >
        {[0, 1, 2].map((card) => (
          <div
            key={card}
            className={`flex h-36 w-20 flex-col justify-between rounded-xl border border-white/10 p-2.5 ${
              card === 1
                ? 'scale-105 bg-gradient-to-b from-[#00A8FF]/25 to-[#0B1424] shadow-[0_12px_30px_-10px_rgba(0,168,255,0.45)]'
                : 'bg-white/5 opacity-80'
            }`}
          >
            <div className="h-1.5 w-8 rounded-full bg-white/30" />
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-[#00E5FF]/70" />
              <div className="h-1.5 w-2/3 rounded-full bg-white/25" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#07101F] to-[#05070D] p-6"
      aria-label={title}
    >
      <div className="grid w-full max-w-[200px] grid-cols-3 gap-3">
        {[
          'from-[#00A8FF]/50 to-[#051024]',
          'from-[#00E5FF]/45 to-[#061321]',
          'from-white/25 to-[#090F1A]',
        ].map((grad, i) => (
          <div
            key={i}
            className={`aspect-square rounded-full border border-white/15 bg-gradient-to-tr ${grad}`}
          />
        ))}
      </div>
    </div>
  );
}

export function AppDeviceArtwork({
  variant,
  name,
}: {
  variant: 'samiti' | 'ecommerce';
  name: string;
}) {
  if (variant === 'samiti') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#050C1A] via-[#0A1529] to-[#05070D] p-5 sm:p-7"
        aria-label={`${name} mobile interface preview`}
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#00A8FF]/18 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#00E5FF]/12 blur-3xl" />

        <div className="relative flex w-full max-w-[300px] flex-col gap-3 rounded-2xl border border-white/15 bg-[#080E1B] p-4 shadow-2xl">
          <div className="mx-auto h-1 w-12 rounded-full bg-white/20" />
          <div className="flex items-center justify-between text-[11px] text-white/75">
            <span className="font-semibold text-white">Samiti Fund</span>
            <span className="tabular-nums text-[#00E5FF]">Monthly Ledger</span>
          </div>

          {/* Total Fund Balance */}
          <div className="rounded-xl border border-[#00A8FF]/30 bg-gradient-to-r from-[#00A8FF]/18 to-[#00E5FF]/10 p-3">
            <p className="text-[10px] text-[#A4B0C2]">Total Fund Balance</p>
            <p className="mt-0.5 font-display text-xl font-bold tabular-nums text-white">
              ৳ 4,85,000
            </p>
            <p className="mt-1 text-[10px] text-[#00E5FF]">This Month: ৳ 24,500 collected</p>
          </div>

          {/* Member Payment Rows */}
          <div className="space-y-1.5">
            {[
              ['Md. Rahim Uddin', '৳ 1,000', 'Paid'],
              ['Kamrul Hasan', '৳ 1,000', 'Paid'],
              ['Sohel Mia', '৳ 1,000', 'Due'],
            ].map(([member, amount, status]) => (
              <div
                key={member}
                className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-2 text-[11px]"
              >
                <span className="truncate text-white/85">{member}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="tabular-nums text-white/75">{amount}</span>
                  <span
                    className={`font-medium ${
                      status === 'Paid' ? 'text-[#00E5FF]' : 'text-amber-400'
                    }`}
                  >
                    {status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#060E1C] via-[#0B1424] to-[#05070D] p-5 sm:p-7"
      aria-label={`${name} mobile interface preview`}
    >
      <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-[#00A8FF]/18 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -right-8 h-40 w-40 rounded-full bg-[#00E5FF]/14 blur-3xl" />

      <div className="relative flex w-full max-w-[300px] flex-col gap-3 rounded-2xl border border-white/15 bg-[#080E1B] p-4 shadow-2xl">
        <div className="mx-auto h-1 w-12 rounded-full bg-white/20" />
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-white">WearCraft Store</span>
          <span className="tabular-nums text-[#00E5FF]">Cart (2)</span>
        </div>

        {/* Categories */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-2 text-[10px]">
          <span className="font-semibold text-[#00E5FF]">All</span>
          <span className="text-white/60">Panjabi</span>
          <span className="text-white/60">Shirts</span>
          <span className="text-white/60">Denim</span>
        </div>

        {/* Mini Product Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
            <div className="h-14 rounded-lg bg-gradient-to-br from-[#00A8FF]/30 to-[#0C1930]" />
            <p className="mt-2 truncate text-[10px] font-medium text-white">Slim Linen Shirt</p>
            <p className="text-[10px] tabular-nums text-[#00E5FF]">৳ 1,650</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
            <div className="h-14 rounded-lg bg-gradient-to-br from-slate-600/40 to-[#091224]" />
            <p className="mt-2 truncate text-[10px] font-medium text-white">Classic Hoodie</p>
            <p className="text-[10px] tabular-nums text-[#00E5FF]">৳ 2,190</p>
          </div>
        </div>

        {/* Order Tracking Bar */}
        <div className="flex items-center justify-between rounded-lg bg-[#00A8FF]/12 px-2.5 py-2 text-[10px]">
          <span className="text-white/85">Order #1042</span>
          <span className="font-medium text-[#00E5FF]">Out for Delivery</span>
        </div>
      </div>
    </div>
  );
}
