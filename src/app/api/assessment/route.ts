import { NextResponse } from 'next/server';

interface AssessmentPayload {
  name?: string;
  email?: string;
  brand?: string;
  stage?: string;
  bottleneck?: string;
  mission?: string;
  timeline?: string;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as AssessmentPayload | null;
  if (!body || !body.name?.trim() || !body.email?.trim()) {
    return NextResponse.json(
      { error: 'Please complete the required fields before submitting.' },
      { status: 400 }
    );
  }

  let focus = {
    pillarId: 'brand',
    pillarTitle: 'Brand & Narrative Architecture',
    headline: 'Clarify your story before amplifying it',
    rationale:
      'Your highest-leverage move right now is sharpening who you transform, why it matters, and how your homepage and offer communicate trust in five seconds.',
    firstMoves: [
      'Audit and rewrite homepage positioning around the human transformation you deliver.',
      'Align founder bio, LinkedIn banner, and outreach copy to one clear promise.',
      'Set up a focused diagnostic or discovery path for warm visitors.',
    ],
  };

  if (body.bottleneck === 'Content feels inconsistent or invisible') {
    focus = {
      pillarId: 'media',
      pillarTitle: 'Creative Content & Attention Engines',
      headline: 'Build a repeatable founder-led storytelling rhythm',
      rationale:
        'You have real value to share, but attention is slipping without a cohesive creative voice and weekly distribution cadence.',
      firstMoves: [
        'Define 3 signature editorial pillars rooted in client transformations and lived insights.',
        'Ship a crisp visual identity system built to stand out on LinkedIn and social feeds.',
        'Turn high-performing posts directly into warm discovery conversations.',
      ],
    };
  } else if (
    body.bottleneck === 'Attention is not converting into clients' ||
    body.bottleneck === 'Disconnected tools and scattered follow-up'
  ) {
    focus = {
      pillarId: 'growth',
      pillarTitle: 'Pipeline & Conversion Systems',
      headline: 'Connect attention, outreach, and CRM into one loop',
      rationale:
        'You do not have an awareness problem—you have a conversion and follow-through leak between interest and booked partnerships.',
      firstMoves: [
        'Streamline the journey from content or landing page to a clear diagnostic intake.',
        'Replace scattered DMs and spreadsheets with a clean CRM follow-up workflow.',
        'Pair personalized outbound with story-driven proof so replies feel warm.',
      ],
    };
  }

  return NextResponse.json({
    receivedAt: new Date().toISOString(),
    name: body.name.trim(),
    brand: body.brand?.trim() || 'Your brand',
    recommendation: focus,
  });
}
