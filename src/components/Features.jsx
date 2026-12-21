
import "./Features.css";

const features = [
  {
    number: "01",
    label: "ORGANIZATION WORKSPACE",
    title: "One organization. Everything connected.",
    description:
      "Bring your entire organization together in one connected communication space. Keep your team's work organized and accessible.",
    points: [
      "One shared organization space",
      "Connected team experience",
      "Organized communication",
    ],
    type: "workspace",
  },
  {
    number: "02",
    label: "INDIVIDUAL EMAIL BOXES",
    title: "Every member. Their own space.",
    description:
      "Give every member an individual email space while keeping everyone connected through one organization.",
    points: [
      "Individual email boxes",
      "Dedicated space for every member",
      "Simple organization-wide connection",
    ],
    type: "email",
  },
  {
    number: "03",
    label: "SHARED STORAGE",
    title: "More room. 500 GB to share.",
    description:
      "Keep your organization's important files and resources together with shared storage for your team.",
    points: [
      "500 GB shared organization storage",
      "100 MB minimum per email box",
      "Organized file resources",
    ],
    type: "storage",
  },
];

/* =========================================
   WORKSPACE PREVIEW
========================================= */

function WorkspacePreview() {
  return (
    <div className="preview-scene workspace-scene">
      <div className="preview-window">
        <div className="preview-topbar">
          <div className="preview-dots">
            <i />
            <i />
            <i />
          </div>
          <span>OGX WORKSPACE</span>
        </div>

        <div className="workspace-content">
          <div className="workspace-sidebar">
            <div className="workspace-logo">O</div>
            <span className="active">Overview</span>
            <span>Members</span>
            <span>Messages</span>
            <span>Storage</span>
          </div>

          <div className="workspace-main">
            <small>YOUR ORGANIZATION</small>
            <h3>Welcome to your space.</h3>

            <div className="workspace-stats">
              <div>
                <strong>24</strong>
                <small>Members</small>
              </div>
              <div>
                <strong>08</strong>
                <small>Teams</small>
              </div>
            </div>

            <div className="workspace-line" />
            <div className="workspace-line short" />

            <div className="workspace-blocks">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>

      <div className="preview-floating-tag">
        ✦ Everything connected
      </div>
    </div>
  );
}

/* =========================================
   EMAIL PREVIEW
========================================= */

function EmailPreview() {
  return (
    <div className="preview-scene email-scene">
      <div className="email-window">
        <div className="email-header">
          <div className="email-avatar">A</div>

          <div>
            <strong>Aditya Kumar</strong>
            <small>Personal email box</small>
          </div>

          <span className="email-status">● Active</span>
        </div>

        <div className="email-body">
          <div className="email-sidebar">
            <span className="selected">Inbox</span>
            <span>Sent</span>
            <span>Drafts</span>
            <span>Archive</span>
          </div>

          <div className="email-list">
            <div className="email-item">
              <b>Organization Team</b>
              <small>Welcome to your OGX space</small>
            </div>

            <div className="email-item">
              <b>Project Updates</b>
              <small>Your weekly team update</small>
            </div>

            <div className="email-item">
              <b>Admin Team</b>
              <small>New organization announcement</small>
            </div>
          </div>
        </div>
      </div>

      <div className="preview-floating-tag">
        ✦ Your own email space
      </div>
    </div>
  );
}

/* =========================================
   STORAGE PREVIEW
========================================= */

function StoragePreview() {
  return (
    <div className="preview-scene storage-scene">
      <div className="storage-window">
        <div className="storage-heading">
          <div>
            <small>ORGANIZATION STORAGE</small>
            <h3>Shared space</h3>
          </div>
          <span>✦</span>
        </div>

        <div className="storage-amount">
          <strong>500 GB</strong>
          <span>Available shared storage</span>
        </div>

        <div className="storage-progress">
          <span />
        </div>

        <div className="storage-details">
          <div>
            <i className="storage-folder" />
            Documents
            <b>120 GB</b>
          </div>

          <div>
            <i className="storage-folder purple" />
            Team files
            <b>85 GB</b>
          </div>

          <div>
            <i className="storage-folder lime" />
            Resources
            <b>45 GB</b>
          </div>
        </div>
      </div>

      <div className="preview-floating-tag">
        ✦ Room for your whole team
      </div>
    </div>
  );
}

/* =========================================
   FEATURE VISUAL SELECTOR
========================================= */

function FeatureVisual({ type }) {
  switch (type) {
    case "workspace":
      return <WorkspacePreview />;

    case "email":
      return <EmailPreview />;

    case "storage":
      return <StoragePreview />;

    default:
      return null;
  }
}

/* =========================================
   MAIN FEATURES SECTION
========================================= */

function Features() {
  return (
    <section className="features-section" id="features">

      {/* SECTION HEADING */}

      <div className="features-heading">
        <span className="features-eyebrow">
          ✳ THE OGX EXPERIENCE
        </span>

        <h2>
          Built for <span>Modern Teams.</span>
        </h2>

        <p>
          Everything your organization needs to stay connected,
          organized and moving forward.
        </p>
      </div>

      {/* STICKY CARD CONTAINER */}

      <div className="features-stack">

        {features.map((feature, index) => (
          <article
            key={feature.number}
            className={`feature-card feature-card-${feature.type}`}
            style={{
              zIndex: index + 1,
            }}
          >

            {/* LEFT SIDE VISUAL */}

            <div className="feature-card-visual">
              <FeatureVisual type={feature.type} />
            </div>

            {/* RIGHT SIDE CONTENT */}

            <div className="feature-card-copy">

              <span className="feature-number">
                {feature.number} / {feature.label}
              </span>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <ul>
                {feature.points.map((point) => (
                  <li key={point}>
                    <span className="feature-check">✓</span>
                    {point}
                  </li>
                ))}
              </ul>

              <a href="#pricing" className="feature-link">
                Explore OGX
                <span>↗</span>
              </a>

            </div>
          </article>
        ))}

      </div>
    </section>
  );
}

export default Features;
