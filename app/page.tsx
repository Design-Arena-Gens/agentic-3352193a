"use client";

import { useMemo, useState } from "react";
import { buildBlueprint, PipelineBlueprint } from "../lib/generator";

const sampleScene = `Monsoon-soaked Mumbai rooftop at midnight, neon signs flickering, two rival dancers preparing for a showdown while monsoon clouds coil overhead and lightning teases the horizon.`;

type BlueprintSectionProps = {
  blueprint: PipelineBlueprint;
};

function SummaryPanel({ blueprint }: BlueprintSectionProps) {
  const { summary } = blueprint;
  return (
    <section className="panel">
      <span className="tagline">Director&apos;s Brief</span>
      <h2>सीन डीएनए / Scene DNA</h2>
      <div className="plan-grid">
        <SummaryRow label="स्थान / Locale" value={summary.locale} />
        <SummaryRow label="मूड" value={summary.mood} />
        <SummaryRow label="वेळ / Time" value={summary.timeOfDay} />
        <SummaryRow label="कॅमेरा भाषा" value={summary.camera} />
        <SummaryRow label="रिगिंग नोट" value={summary.characterNote} />
        <SummaryRow label="FX Cluster" value={summary.effects.join(", ")} />
      </div>
    </section>
  );
}

type SummaryRowProps = {
  label: string;
  value: string;
};

function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <div className="stage-card">
      <h4>{label}</h4>
      <p>{value}</p>
    </div>
  );
}

function StagePanel({ blueprint }: BlueprintSectionProps) {
  return (
    <section className="panel">
      <span className="tagline">Pipeline Blueprint</span>
      <h2>मो़ड्युलर VFX स्टेजेस / Modular Stages</h2>
      <div className="plan-grid">
        {blueprint.stages.map((stage) => (
          <article className="stage-card" key={stage.title}>
            <h4>{stage.title}</h4>
            <ul>
              {stage.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function SimulationPanel({ blueprint }: BlueprintSectionProps) {
  return (
    <section className="panel">
      <span className="tagline">FX Tech Specs</span>
      <h2>सिम पॅराम्स / Simulation Parameters</h2>
      {blueprint.simulations.map((channel) => (
        <article className="stage-card" key={channel.title}>
          <h4>{channel.title}</h4>
          <ul>
            {channel.specs.map((spec) => (
              <li key={spec.label}>
                <strong>{spec.label}:</strong> {spec.value}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

function LightingPanel({ blueprint }: BlueprintSectionProps) {
  const { lighting } = blueprint;
  return (
    <section className="panel">
      <span className="tagline">Lighting Bible</span>
      <h2>लाईटिंग सेटअप / Lighting Setup</h2>
      <article className="stage-card">
        <ul>
          <li>
            <strong>HDRI:</strong> {lighting.hdr}
          </li>
          <li>
            <strong>Key:</strong> {lighting.key}
          </li>
          <li>
            <strong>Fill:</strong> {lighting.fill}
          </li>
          <li>
            <strong>Rim:</strong> {lighting.rim}
          </li>
          <li>
            <strong>Practicals:</strong> {lighting.practicals}
          </li>
        </ul>
      </article>
    </section>
  );
}

function RenderPanel({ blueprint }: BlueprintSectionProps) {
  const { render } = blueprint;
  return (
    <section className="panel">
      <span className="tagline">Render Spec</span>
      <h2>रेन्डर कॉन्फिग / Render Configuration</h2>
      <article className="stage-card">
        <ul>
          <li>
            <strong>Resolution:</strong> {render.resolution}
          </li>
          <li>
            <strong>Frame Rate:</strong> {render.frameRate}
          </li>
          <li>
            <strong>Sampling:</strong> {render.samples}
          </li>
          <li>
            <strong>Motion Blur:</strong> {render.motionBlur}
          </li>
          <li>
            <strong>Denoise:</strong> {render.denoise}
          </li>
          <li>
            <strong>Engine:</strong> {render.engine}
          </li>
        </ul>
      </article>
    </section>
  );
}

function CompositingPanel({ blueprint }: BlueprintSectionProps) {
  const { compositing } = blueprint;
  return (
    <section className="panel">
      <span className="tagline">Comp Stack</span>
      <h2>कंपोजिट लेयर्स / Compositing</h2>
      <article className="stage-card">
        <h4>लेयर्स</h4>
        <ul>
          {compositing.layers.map((layer) => (
            <li key={layer.name}>
              <strong>{layer.name}</strong> — {layer.blend} — {layer.notes}
            </li>
          ))}
        </ul>
        <h4>कलर ग्रेड</h4>
        <p>{compositing.grading}</p>
        <h4>FX Polish</h4>
        <p>{compositing.fx}</p>
      </article>
    </section>
  );
}

function ExportPanel({ blueprint }: BlueprintSectionProps) {
  const { delivery } = blueprint;
  return (
    <section className="panel">
      <span className="tagline">Delivery</span>
      <h2>फायनल एक्स्पोर्ट / Final Export</h2>
      <article className="stage-card">
        <ul>
          <li>
            <strong>Format:</strong> {delivery.format}
          </li>
          <li>
            <strong>Codec:</strong> {delivery.codec}
          </li>
          <li>
            <strong>Bit Depth:</strong> {delivery.bitDepth}
          </li>
          <li>
            <strong>Color Space:</strong> {delivery.colorSpace}
          </li>
          <li>
            <strong>Delivery:</strong> {delivery.delivery}
          </li>
        </ul>
      </article>
    </section>
  );
}

function BlueprintView({ blueprint }: { blueprint: PipelineBlueprint | null }) {
  if (!blueprint) {
    return (
      <section className="panel">
        <h2>तुमचा व्हिजन लिहा / Describe Your Scene</h2>
        <p className="header-subtitle">
          सीन बद्दल जितक्या तपशीलात लिहाल तितका output अधिक सिनेमॅटिक होईल. Use Marathi and
          English freely — the planner will respond in cinematic bilingual tone.
        </p>
      </section>
    );
  }

  return (
    <>
      <SummaryPanel blueprint={blueprint} />
      <StagePanel blueprint={blueprint} />
      <SimulationPanel blueprint={blueprint} />
      <LightingPanel blueprint={blueprint} />
      <RenderPanel blueprint={blueprint} />
      <CompositingPanel blueprint={blueprint} />
      <ExportPanel blueprint={blueprint} />
    </>
  );
}

export default function Home() {
  const [description, setDescription] = useState<string>("");
  const [userGenerated, setUserGenerated] = useState<PipelineBlueprint | null>(null);

  const previewBlueprint = useMemo(() => buildBlueprint(sampleScene), []);

  const activeBlueprint = userGenerated ?? previewBlueprint;

  return (
    <main>
      <header>
        <span className="tagline">Cinematic Control Room</span>
        <h1 className="header-title">Agentic VFX Supervisor</h1>
        <p className="header-subtitle">
          Marathi + English pipeline notes crafted instantly. Input your vision, receive a complete
          cinematic breakdown ready for Houdini, Maya, Unreal, Nuke, आणि ShotGrid syncing.
        </p>
      </header>

      <section className="panel">
        <h2>Scene Input</h2>
        <p className="header-subtitle">
          Write your brief. Example loaded आहे — त्याला override करा आणि Generate pipeline वर क्लिक करा.
        </p>
        <textarea
          placeholder="Describe the scene..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button onClick={() => setDescription(sampleScene)}>Load Example</button>
          <button
            onClick={() => setUserGenerated(buildBlueprint(description))}
            disabled={!description.trim()}
          >
            Generate Pipeline
          </button>
        </div>
      </section>

      <BlueprintView blueprint={activeBlueprint} />

      <p className="footer-note">
        Render ready. Maintain version control, publish caches, आणि trust the pipeline.
      </p>
    </main>
  );
}
