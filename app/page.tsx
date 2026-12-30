import ZoneMap from "./ZoneMap";
import { ZONES } from "./zones";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
    {/* Hero Section */}
    <section className="relative bg-slate-900 text-white py-16 px-6 text-center">
    <div className="max-w-4xl mx-auto">
    <h1 className="text-4xl md:text-6xl font-black mb-4 uppercase tracking-tight">
    Mobile Automotive <span className="text-orange-500">A/C</span>, <span className="text-blue-400">Heat</span> &amp; General Auto Repair
    </h1>
    <p className="text-xl md:text-2xl font-semibold mb-3">
    By Appointment Only &middot; Serving Central Georgia
    </p>
    <p className="text-base md:text-lg text-slate-300 mb-8">
    Mobile service throughout Central Georgia. Vehicle drop-off and pickup available for larger jobs.
    </p>
    <div className="flex flex-col sm:flex-row justify-center gap-4">
    <a
    href="tel:2296992496"
    className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition shadow-lg"
    >
    Call 229-699-2496
    </a>
    <a
    href="sms:2296992496"
    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition shadow-lg"
    >
    Text Now
    </a>
    </div>
    </div>
    </section>

    {/* Why Tyler Heating & Air */}
    <section className="pt-16 px-6 max-w-4xl mx-auto text-center">
    <h2 className="text-3xl font-bold mb-6 uppercase">Done Right</h2>
    <p className="text-lg text-slate-700">
    My background is avionics, where &apos;close enough&apos; isn&apos;t good enough. I&apos;m not the fastest or the cheapest, but I take the time to diagnose it right and fix it right. That means checking the system properly, explaining what I found, and not throwing parts at a problem hoping one sticks.
    </p>
    </section>

    {/* Services Section */}
    <section className="pt-16 px-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-8 uppercase">Professional Services</h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
    {[
      "A/C Diagnosis & Leak Detection",
      "Recharge & Refrigerant Service",
      "Compressor & Component Replacement",
      "Heat, Defrost & Airflow Repair"
    ].map((service) => (
      <div key={service} className="p-6 border-2 border-slate-100 rounded-xl shadow-sm bg-slate-50 hover:border-orange-500 transition-colors">
      <p className="font-bold text-lg leading-tight">{service}</p>
      </div>
    ))}
    </div>
    </section>

    {/* Upfront Prices */}
    <section className="pt-16 px-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-8 uppercase">Upfront Prices</h2>
    <div className="flex flex-col gap-6">
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
    {[
      { name: "A/C Check", price: "$95", note: "Performance test and leak check" },
      { name: "Heat Check", price: "$95", note: "Performance test and coolant system check" },
      { name: "A/C & Heat Check", price: "$150", note: "Both checks in one visit" },
      { name: "A/C Recharge", price: "from $225", note: "R-134a $225 · R-1234yf $365. Leak test, vacuum, dye and up to 2 lb of refrigerant" },
    ].map((item) => (
      <div key={item.name} className="p-6 border-2 border-slate-100 rounded-xl shadow-sm bg-white text-center">
      <p className="font-bold text-lg uppercase">{item.name}</p>
      <p className="text-3xl font-black text-orange-600 my-2">{item.price}</p>
      <p className="text-sm text-slate-600">{item.note}</p>
      </div>
    ))}
    </div>

    <p className="text-center text-slate-600">
    Most 1994 to mid-2010s vehicles use R-134a. Most newer ones use R-1234yf. Not sure? Text me the year, make and model and I&apos;ll tell you which.
    </p>

    {/* Diagnosis */}
    <div className="bg-slate-900 text-white rounded-xl p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8 text-center md:text-left">
    <div className="md:w-1/3">
    <p className="text-sm font-semibold text-blue-300 uppercase tracking-wide">Need more than a check?</p>
    <p className="font-bold text-lg uppercase mt-2">Diagnosis</p>
    <p className="text-3xl font-black text-orange-500 my-2">$150</p>
    </div>
    <p className="md:w-2/3 text-slate-200">
    Up to 1 hour of hands-on testing to find problems a quick check can&apos;t pin down, like electrical faults and problems that come and go.
    </p>
    </div>

    {/* Deposit and check credit */}
    <div className="bg-orange-50 border-2 border-orange-500 rounded-xl p-6 text-center">
    <p className="font-bold text-lg">Your check or diagnosis comes off the repair</p>
    <p className="mt-2 text-slate-700">
    Approve a repair that visit and pay the deposit to schedule it, and what you paid for the check, or up to 1 hour of diagnosis, is credited in full. The work can be done another day.
    </p>
    <p className="font-bold text-lg mt-6">Deposit to schedule</p>
    <p className="mt-2 text-slate-700">
    This applies to all quoted repairs, A/C and heat included. Parts paid upfront, plus 25% of labor. If you supply the parts, the deposit is 25% of labor. The balance is due when the work is complete.
    </p>
    </div>

    </div>
    </section>


    {/* General Auto Repair */}
    <section className="pt-16 px-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-8 uppercase">General Auto Repair</h2>
    <p className="text-center text-slate-600 max-w-3xl mx-auto mb-8">
    A lot of common jobs have a flat price so you know the number up front. <strong className="text-slate-800">Prices below are labor only. Parts and fluids are extra.</strong> The flat rates are for most cars and trucks. Pair means left and right together.
    </p>
    <div className="grid md:grid-cols-2 gap-6">
    {[
      { title: "Brakes", items: [
        ["Brake pads, front or rear pair", "$150"],
        ["Brake pads and rotors, front or rear pair", "$225"],
        ["Drum brake shoes and hardware, front or rear pair", "$225"],
        ["Caliper or wheel cylinder, added during same job", "$75 each"],
        ["Brake hose, added during same job", "$50 each"],
        ["Brake fluid flush", "$95"],
      ]},
      { title: "Maintenance and Fluids", items: [
        ["Oil change", "$75"],
        ["Coolant flush", "$150"],
        ["Differential fluid service, front or rear", "$95 each"],
        ["Transfer case fluid service", "$75"],
        ["Power steering fluid flush", "$95"],
      ]},
      { title: "Engine", items: [
        ["Spark plugs, 4-cylinder", "$150"],
        ["Spark plugs, V6", "$225"],
        ["Spark plugs, V8", "$300"],
        ["Ignition coil, added during same job", "$25 each"],
        ["Serpentine belt", "$95"],
        ["Serpentine belt and tensioner", "$150"],
        ["Thermostat", "$150"],
        ["Radiator", "$300"],
        ["Fuel filter (external)", "$95"],
        ["Valve cover gasket, one side / both sides", "$225 / $375"],
        ["Engine mount", "$150 each"],
      ]},
      { title: "Suspension and Steering", items: [
        ["Shocks, front or rear pair", "$150"],
        ["Sway bar end links, pair", "$135"],
        ["Sway bar frame bushings, added during same job", "$50"],
        ["Outer tie rod ends, pair", "$180"],
        ["Wheel hub and bearing assembly, one side / pair", "$225 / $375"],
        ["Control arm, one side", "$225"],
        ["CV axle, one side", "$225"],
        ["U-joints, first / each additional during same job", "$150 / $75"],
      ]},
      { title: "Electrical, Starting, and Charging", items: [
        ["Parasitic draw test (battery draining while parked)", "$150"],
        ["Battery replacement", "$75"],
        ["Alternator", "$225"],
        ["Starter", "$225"],
        ["Headlight or taillight bulb replacement", "$50"],
        ["Window regulator", "$225"],
        ["Door lock actuator", "$225"],
        ["Blower motor", "$150"],
        ["Blower resistor, added during same job", "$25"],
      ]},
    ].map((cat) => (
      <div key={cat.title} className="p-6 border-2 border-slate-100 rounded-xl shadow-sm bg-white">
      <h3 className="font-bold text-lg uppercase mb-4">{cat.title}</h3>
      <ul>
      {cat.items.map(([name, price]) => (
        <li key={name} className="flex justify-between gap-4 py-2 border-b border-slate-100 last:border-0">
        <span className="text-slate-700">{name}</span>
        <span className="font-black text-orange-600 whitespace-nowrap">{price}</span>
        </li>
      ))}
      </ul>
      {cat.title === "Suspension and Steering" && (
        <div className="bg-orange-50 border-2 border-orange-500 rounded-xl p-4 mt-4 text-sm text-slate-700">
        <p className="font-bold text-slate-800">About alignments</p>
        <p className="mt-2">I do not perform front-end alignments. Tie rod ends, control arms, ball joints, and struts require an alignment afterward, at a separate cost. Some other suspension work can affect alignment as well, and I will let you know if yours does.</p>
        <p className="mt-2">Before I begin a repair that requires an alignment, I inspect the related steering and suspension components. If additional repairs are needed for the alignment to be performed, I will not start the job until those repairs are approved. This inspection is intended to make sure the vehicle is ready for the alignment shop, although the shop may still find an issue during its own inspection.</p>
        <p className="mt-2">If the alignment shop finds an issue I did not catch, that decision is outside my control, and I cannot guarantee the shop will perform the alignment. Any additional repairs the shop requires are quoted separately and are not included in my price, and the alignment fee remains the customer's responsibility.</p>
        <p className="mt-2">For drop-off repairs, I can arrange for the alignment to be completed at a shop that I trust.</p>
        </div>
      )}
      </div>
    ))}
    </div>
    <p className="text-center text-slate-600 max-w-3xl mx-auto mt-8">
    Some jobs vary too much by vehicle for a flat price, like timing belts, water pumps, ball joints, struts, and transmission pan-drop service. Those are priced by the vehicle.
    </p>
    </section>

    {/* How Pricing Works */}
    <section className="pt-16 px-6 max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-8 uppercase">How Pricing Works</h2>
    <div className="p-6 border-2 border-slate-100 rounded-xl shadow-sm bg-slate-50 text-slate-700">
    <p>Before I inspect your vehicle, prices are estimates and can change if I find something extra or the job will take much longer than normal.</p>
    <p className="mt-3">After inspection, I can quote it. That price is solid unless something unexpected comes up, like a stuck or broken bolt.</p>
    <p className="mt-3">If that happens, I&apos;ll stop and ask first. You can take the vehicle as it sits, or approve the extra cost on top of the quote.</p>
    </div>
    </section>

    {/* Warranty */}
    <section className="pt-16 pb-16 px-6 max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-8 uppercase">Warranty</h2>
    <div className="bg-orange-50 border-2 border-orange-500 rounded-xl p-6 text-center">
    <p className="font-bold text-lg">90-day warranty on labor</p>
    <p className="mt-2 text-slate-700">Parts carry the manufacturer&apos;s warranty. If someone else alters or repairs my work afterward, the labor warranty is void. Customer-supplied parts carry no warranty from me, and labor to replace a defective customer-supplied part is not covered. An A/C recharge without a leak repair is not covered for refrigerant loss.</p>
    </div>
    </section>

    {/* Service Area Section */}
    <section className="bg-slate-50 border-t border-slate-100 py-16 px-6">
    <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-3xl font-bold mb-8 uppercase">Service Area</h2>
    <p className="text-lg text-slate-600 mb-8">
    Mobile service across Central Georgia, based in Unadilla. Travel is priced by county, with one travel fee per visit.
    </p>
    <ZoneMap />
    <div className="grid gap-6 md:grid-cols-3 text-left">
    {ZONES.map((zone) => (
      <div key={zone.name} className="bg-white border border-slate-200 rounded-xl p-6">
      <h3 className="font-bold text-slate-800 uppercase flex items-center gap-2">
      <span className="inline-block w-3 h-3 rounded-sm border border-slate-300" style={{ backgroundColor: zone.fill }} />
      {zone.name}
      </h3>
      <p className="text-sm font-semibold text-slate-500 mb-3">{zone.fee}</p>
      <div className="flex flex-wrap gap-2">
      {zone.counties.map((county) => (
        <span key={county} className="bg-slate-50 border border-slate-200 rounded-full px-3 py-1 text-sm font-semibold text-slate-700">
        {county} County
        </span>
      ))}
      </div>
      </div>
    ))}
    </div>
    <p className="text-sm text-slate-500 mt-8 max-w-2xl mx-auto">
    Outside these counties? Call or text for a quote.
    Your travel fee is based on the county where the vehicle is located. Travel fees are not credited toward repairs.
    </p>
    </div>
    </section>
    </main>
  );
}
