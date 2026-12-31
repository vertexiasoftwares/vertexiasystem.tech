import React, { useRef } from 'react';
import { Compass, Layers, Cpu, Rocket } from 'lucide-react';
import { FlowConnectorArrow } from '../utils/homeAnimations';
import { useSequentialPipeline } from '../utils/pipelineHook';
import './Process.css';

export default function Process() {
  const pipelineRef = useRef(null);

  const steps = [
    {
      id: 'PHASE',
      timeframe: '01',
      title: 'DISCOVER',
      animType: 'discover',
      Icon: Compass,
      description: 'We analyze your business requirements, map out store workflows, and finalize the exact system scope.',
      tags: ['REQUIREMENT ANALYSIS', 'WORKFLOW MAPPING', 'SCOPE & ESTIMATE'],
    },
    {
      id: 'PHASE',
      timeframe: '02',
      title: 'DESIGN',
      animType: 'design',
      Icon: Layers,
      description: 'Intuitive UI/UX design, POS screen layouts, and clickably optimized user flows for fast cashier billing.',
      tags: ['POS INTERFACE', 'USER FLOWS', 'DESIGN SYSTEM'],
    },
    {
      id: 'PHASE',
      timeframe: '03',
      title: 'BUILD',
      animType: 'build',
      Icon: Cpu,
      description: 'Core backend architecture, database setup, POS terminal integration, and rigorous module testing.',
      tags: ['CORE ARCHITECTURE', 'POS & INVENTORY', 'TESTING & QA'],
    },
    {
      id: 'PHASE',
      timeframe: '04',
      title: 'SHIP',
      animType: 'ship',
      Icon: Rocket,
      description: 'Final deployment on local hardware or cloud, staff training, and live system monitoring support.',
      tags: ['DEPLOYMENT', 'STAFF TRAINING', 'ONGOING SUPPORT'],
    },
  ];

  const timeline = useSequentialPipeline(steps.length, pipelineRef, 2100);

  return (
    <section className="process-section home-reveal" id="process" aria-label="Our development process.">
      <div className="process-container">
        {/* Section Header */}
        <div className="process-head">
          <div className="process-title-group">
            <div className="process-pill">
              <span className="pill-cube" aria-hidden="true"></span>
              <span className="pill-bracket">[</span>
              <span className="pill-label">PROCESS</span>
              <span className="pill-bracket">]</span>
            </div>

            <h2 className="process-headline">
              OUR DEVELOPMENT
              <br />
              <span className="process-accent">PROCESS.</span>
            </h2>
          </div>

          <p className="process-description">
            Every project runs on a structured milestone board: clear tracking, transparent sprints, and reliable delivery.
          </p>
        </div>

        {/* Live Animated 4-Stage Pipeline Indicator */}
        <div ref={pipelineRef} className="process-live-pipeline" aria-label="Animated milestone flow">
          {steps.map((step, idx) => {
            const StepIcon = step.Icon;
            const isActive = timeline.stage === idx;
            const isPassed = timeline.stage > idx;
            const arrowState = isPassed
              ? 'completed'
              : isActive && timeline.traveling
                ? 'traveling'
                : 'idle';

            return (
              <React.Fragment key={step.timeframe}>
                <button
                  type="button"
                  onClick={() => timeline.setManualStage(idx)}
                  className={`process-pipe-node ${isActive ? 'is-active' : isPassed ? 'is-passed' : ''}`}
                >
                  <span className={`pipe-num anim-${step.animType}`}>
                    <StepIcon size={15} strokeWidth={2.2} />
                  </span>
                  <span className="pipe-text-col">
                    <span className="pipe-step-tag">{step.timeframe}</span>
                    <span className="pipe-label">{step.title}</span>
                  </span>
                </button>
                {idx < steps.length - 1 ? (
                  <FlowConnectorArrow
                    state={arrowState}
                    progress={isActive && timeline.traveling ? timeline.progress : 0}
                    width={46}
                  />
                ) : null}
              </React.Fragment>
            );
          })}
        </div>

        {/* 4 Process Steps List */}
        <div className="process-steps" role="list">
          {steps.map((step, idx) => {
            const StepIcon = step.Icon;
            const isHighlighted = timeline.stage === idx;
            return (
              <div
                key={step.timeframe}
                className={`process-step-row ${isHighlighted ? 'is-active-phase' : ''}`}
                role="listitem"
                onMouseEnter={() => timeline.setManualStage(idx)}
                onMouseLeave={() => timeline.setManualStage(null)}
              >
                {/* Animated Phase Icon Badge */}
                <div className={`step-icon anim-${step.animType}`} aria-hidden="true">
                  <span className="step-icon-ring" />
                  <StepIcon size={22} strokeWidth={2.1} className="step-lucide-icon" />
                </div>

                {/* Step Content */}
                <div className="step-content">
                  <div className="step-meta">
                    <span className="step-id">{step.id}</span>
                    <span className="step-time">{step.timeframe}</span>
                  </div>

                  <h3 className="step-title">{step.title}</h3>

                  <p className="step-desc">{step.description}</p>

                  <div className="step-tags" role="list">
                    {step.tags.map((tag) => (
                      <span key={tag} className="step-tag-pill" role="listitem">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
