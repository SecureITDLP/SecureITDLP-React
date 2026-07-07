import React, { useState } from "react";

const CreateNetworkPolicy = () => {
  // State for all form data
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    policyName: "asagds",
    description: "sscsc",
    fileTypes: {
      pdf: true,
      doc: true,
      png: true,
      jpeg: true,
    },
    applications: {
      chrome: true,
      firefox: true,
      fileZilla: true,
      winSCP: true,
    },
    keywords: ["hbgn"],
    regex: ["ghghg"],
    channels: {
      browserUpload: true,
      ftpTransfer: true,
      peripheralTransfer: true,
      networkShare: true,
      clipboardCopy: true,
      emailShares: true,
    },
    severity: {
      critical: true,
      high: true,
      medium: true,
      medium2: true,
    },
    fileCategories: ["BusinessDoc", "Personal", "Code", "Financial", "Legal"],
  });

  // Step configuration

  const steps = [
    { id: 1, label: "General Info", icon: "📄" },
    { id: 2, label: "File Type", icon: "📁" },
    { id: 3, label: "Application", icon: "📦" },
    { id: 4, label: "Conditions", icon: "📋" },
    { id: 5, label: "Channels", icon: "🌐" },
    { id: 6, label: "Severity", icon: "⚙️" },
    { id: 7, label: "Summary", icon: "📝" },
  ];

  // Navigation handlers
  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const handlePrevious = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  // Toggle handlers for checkboxes
  const toggleSelection = (category, id) => {
    setFormData({
      ...formData,
      [category]: {
        ...formData[category],
        [id]: !formData[category][id],
      },
    });
  };

  // Add/remove handlers for dynamic lists
  const addItem = (category, value) => {
    if (value.trim() && !formData[category].includes(value.trim())) {
      setFormData({
        ...formData,
        [category]: [...formData[category], value.trim()],
      });
    }
  };

  const removeItem = (category, index) => {
    setFormData({
      ...formData,
      [category]: formData[category].filter((_, i) => i !== index),
    });
  };

  // Step 1: General Information
  const renderGeneralInfo = () => (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium">General Information</h3>
        <span className="text-sm text-gray-400">Add basic policy details</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium mb-2">Policy Name</label>
          <input
            type="text"
            value={formData.policyName}
            onChange={(e) => setFormData({ ...formData, policyName: e.target.value })}
            placeholder="Enter Policy Name"
            className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Description"
            className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>
      <div className="flex justify-end gap-4">
        <button
          onClick={handlePrevious}
          disabled={activeStep === 0}
          className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 disabled:opacity-50"
        >
          Previous
        </button>
        <button onClick={handleNext} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Next
        </button>
      </div>
    </div>
  );

  // Step 2: File Type Configuration
  const renderFileType = () => {
    const fileTypes = [
      { id: "pdf", label: "Pdf", description: "Portable document format" },
      { id: "doc", label: "Doc", description: "Legacy Word document" },
      { id: "png", label: "Png", description: "Lossless raster image" },
      { id: "jpeg", label: "Jpeg", description: "Compressed photo image" },
    ];

    return (
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-lg font-medium">File Type Configuration</h3>
            <p className="text-sm text-gray-400">Select File type to be controlled</p>
          </div>
          <button className="text-sm text-blue-400 hover:text-blue-300">Select All</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {fileTypes.map((file) => (
            <div
              key={file.id}
              onClick={() => toggleSelection("fileTypes", file.id)}
              className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer ${
                formData.fileTypes[file.id] ? "bg-blue-800 border-blue-600" : "bg-gray-700 border-gray-600 hover:bg-gray-600"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">📄</span>
                <div>
                  <h4 className="font-medium">{file.label}</h4>
                  <p className="text-xs text-gray-400">{file.description}</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={formData.fileTypes[file.id]}
                onChange={() => toggleSelection("fileTypes", file.id)}
                className="w-5 h-5 accent-blue-600"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-4 mt-6">
          <button onClick={handlePrevious} className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600">
            Previous
          </button>
          <button onClick={handleNext} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Next
          </button>
        </div>
      </div>
    );
  };

  // Step 3: Application Sources
  const renderApplication = () => {
    const applications = [
      { id: "chrome", label: "Chrome", description: "Chromium-based browser" },
      { id: "firefox", label: "Firefox", description: "Mozilla Firefox browser" },
      { id: "fileZilla", label: "FileZilla", description: "FTP client" },
      { id: "winSCP", label: "WinSCP", description: "SFTP client" },
    ];

    return (
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-lg font-medium">Application Sources</h3>
            <p className="text-sm text-gray-400">Choose which applications this DLP policy will monitor for data activity.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {applications.map((app) => (
            <div
              key={app.id}
              onClick={() => toggleSelection("applications", app.id)}
              className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer ${
                formData.applications[app.id] ? "bg-blue-800 border-blue-600" : "bg-gray-700 border-gray-600 hover:bg-gray-600"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">🌐</span>
                <div>
                  <h4 className="font-medium">{app.label}</h4>
                  <p className="text-xs text-gray-400">{app.description}</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={formData.applications[app.id]}
                onChange={() => toggleSelection("applications", app.id)}
                className="w-5 h-5 accent-blue-600"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-4 mt-6">
          <button onClick={handlePrevious} className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600">
            Previous
          </button>
          <button onClick={handleNext} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Next
          </button>
        </div>
      </div>
    );
  };

  // Step 4: Policy Conditions
  const renderConditions = () => (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium">Policy Condition</h3>
        <span className="text-sm text-gray-400">Defines condition</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Keyword</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              placeholder="eg: hello, get lost"
              className="flex-1 p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addItem("keywords", e.target.value);
                  e.target.value = "";
                }
              }}
            />
            <button
              onClick={() => addItem("keywords", document.querySelector("input[placeholder='eg: hello, get lost']").value)}
              className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              +
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.keywords.map((keyword, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-blue-700 px-3 py-1 rounded-full text-sm"
              >
                {keyword}
                <button onClick={() => removeItem("keywords", index)} className="text-xs">✕</button>
              </div>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Regular Expression</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              placeholder="eg: hello, get lost"
              className="flex-1 p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addItem("regex", e.target.value);
                  e.target.value = "";
                }
              }}
            />
            <button
              onClick={() => addItem("regex", document.querySelectorAll("input[placeholder='eg: hello, get lost']")[1]?.value || "")}
              className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              +
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.regex.map((regex, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-blue-700 px-3 py-1 rounded-full text-sm"
              >
                {regex}
                <button onClick={() => removeItem("regex", index)} className="text-xs">✕</button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-4 mt-6">
        <button onClick={handlePrevious} className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600">
          Previous
        </button>
        <button onClick={handleNext} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Next
        </button>
      </div>
    </div>
  );

  // Step 5: Channel Control
  const renderChannels = () => {
    const channels = [
      { id: "browserUpload", label: "Browser Upload", description: "Upload via browser" },
      { id: "ftpTransfer", label: "FTP Transfer", description: "File Transfer Protocol" },
      { id: "peripheralTransfer", label: "Peripheral Transfer", description: "USB/External devices" },
      { id: "networkShare", label: "Network Share", description: "Shared network folders" },
      { id: "clipboardCopy", label: "Clipboard Copy", description: "Copy to clipboard" },
      { id: "emailShares", label: "Email Shares", description: "Email attachments" },
    ];

    return (
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-lg font-medium">Channel Control</h3>
            <p className="text-sm text-gray-400">Choose which channels this DLP policy will monitor for data activity.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {channels.map((channel) => (
            <div
              key={channel.id}
              onClick={() => toggleSelection("channels", channel.id)}
              className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer ${
                formData.channels[channel.id] ? "bg-blue-800 border-blue-600" : "bg-gray-700 border-gray-600 hover:bg-gray-600"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">🌐</span>
                <div>
                  <h4 className="font-medium">{channel.label}</h4>
                  <p className="text-xs text-gray-400">{channel.description}</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={formData.channels[channel.id]}
                onChange={() => toggleSelection("channels", channel.id)}
                className="w-5 h-5 accent-blue-600"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-4 mt-6">
          <button onClick={handlePrevious} className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600">
            Previous
          </button>
          <button onClick={handleNext} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Next
          </button>
        </div>
      </div>
    );
  };

  // Step 6: Severity Levels (with exact color theme from screenshot)
  const renderSeverity = () => (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">📋</span>
        <div>
          <h3 className="text-lg font-medium">Severity Levels</h3>
          <p className="text-sm text-gray-400">
            Choose which channels this DLP policy will monitor for data activity.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {/* Critical */}
        <div
          onClick={() => toggleSelection("severity", "critical")}
          className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer ${
            formData.severity.critical
              ? "bg-red-900/20 border-red-500"
              : "bg-gray-700 border-gray-600 hover:bg-gray-600"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">🚨</span>
            <div>
              <h4 className="font-medium text-red-400">Critical</h4>
              <p className="text-xs text-gray-400">Google Search browser</p>
            </div>
          </div>
          <input
            type="checkbox"
            checked={formData.severity.critical}
            onChange={() => toggleSelection("severity", "critical")}
            className="w-5 h-5 accent-blue-600"
          />
        </div>

        {/* High */}
        {/* <div
          onClick={() => toggleSelection("severity", "high")}
          className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer ${
            formData.severity.high
              ? "bg-orange-900/20 border-orange-500"
              : "bg-gray-700 border-gray-600 hover:bg-gray-600"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔥</span>
            <div>
              <h4 className="font-medium text-orange-400">High</h4>
              <p className="text-xs text-gray-400">Google Search browser</p>
            </div>
          </div>
          <input
            type="checkbox"
            checked={formData.severity.high}
            onChange={() => toggleSelection("severity", "high")}
            className="w-5 h-5 accent-blue-600"
          />
        </div> */}

        {/* Medium (Yellow) */}
        <div
          onClick={() => toggleSelection("severity", "medium")}
          className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer ${
            formData.severity.medium
              ? "bg-yellow-900/20 border-yellow-500"
              : "bg-gray-700 border-gray-600 hover:bg-gray-600"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <h4 className="font-medium text-yellow-400">Medium</h4>
              <p className="text-xs text-gray-400">Google Search browser</p>
            </div>
          </div>
          <input
            type="checkbox"
            checked={formData.severity.medium}
            onChange={() => toggleSelection("severity", "medium")}
            className="w-5 h-5 accent-blue-600"
          />
        </div>

        {/* Medium (Green) */}
        <div
          onClick={() => toggleSelection("severity", "medium2")}
          className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer ${
            formData.severity.medium2
              ? "bg-green-900/20 border-green-500"
              : "bg-gray-700 border-gray-600 hover:bg-gray-600"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔄</span>
            <div>
              <h4 className="font-medium text-green-400">Medium</h4>
              <p className="text-xs text-gray-400">Google Search browser</p>
            </div>
          </div>
          <input
            type="checkbox"
            checked={formData.severity.medium2}
            onChange={() => toggleSelection("severity", "medium2")}
            className="w-5 h-5 accent-blue-600"
          />
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <button onClick={handlePrevious} className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600">
          Previous
        </button>
        <button onClick={handleNext} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Next
        </button>
      </div>
    </div>
  );

  // Step 7: Policy Review (Summary)
  const renderReview = () => (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-medium">POLICY REVIEW</h3>
        <span className="bg-teal-500 text-white px-3 py-1 rounded-full text-sm">DLP policy</span>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-2">POLICY NAME</h4>
          <p className="text-xl font-semibold">{formData.policyName}</p>
          <p className="text-sm text-gray-400">{formData.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-2">FILE TYPES</h4>
            <div className="flex flex-wrap gap-2">
              {Object.entries(formData.fileTypes)
                .filter(([_, selected]) => selected)
                .map(([id, _]) => (
                  <span key={id} className="bg-blue-700 px-3 py-1 rounded-full text-sm">
                    {id.toUpperCase()}
                  </span>
                ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-2">APPLICATIONS</h4>
            <div className="flex flex-wrap gap-2">
              {Object.entries(formData.applications)
                .filter(([_, selected]) => selected)
                .map(([id, _]) => (
                  <span key={id} className="bg-green-700 px-3 py-1 rounded-full text-sm">
                    {id}
                  </span>
                ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-2">KEYWORD</h4>
            <div className="flex flex-wrap gap-2">
              {formData.keywords.map((keyword, index) => (
                <span key={index} className="bg-gray-700 px-3 py-1 rounded-full text-sm">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-2">REGULAR EXPRESSION</h4>
            <div className="flex flex-wrap gap-2">
              {formData.regex.map((regex, index) => (
                <span key={index} className="bg-gray-700 px-3 py-1 rounded-full text-sm">
                  {regex}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-2">CHANNELS</h4>
          <div className="flex flex-wrap gap-2">
            {Object.entries(formData.channels)
              .filter(([_, selected]) => selected)
              .map(([id, _]) => (
                <span key={id} className="bg-yellow-700 px-3 py-1 rounded-full text-sm">
                  {id.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                </span>
              ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-2">SEVERITY LEVELS</h4>
          <div className="flex flex-wrap gap-2">
            {Object.entries(formData.severity)
              .filter(([_, selected]) => selected)
              .map(([id, _]) => (
                <span
                  key={id}
                  className={`px-3 py-1 rounded-full text-sm ${
                    id === "critical" ? "bg-red-700" :
                    id === "high" ? "bg-orange-700" :
                    id === "medium" ? "bg-yellow-700" :
                    "bg-green-700"
                  }`}
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </span>
              ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-2">FILE CATEGORIES</h4>
          <div className="flex flex-wrap gap-2">
            {formData.fileCategories.map((category, index) => (
              <span key={index} className="bg-purple-700 px-3 py-1 rounded-full text-sm">
                {category}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 text-sm text-green-400">
        Review all settings before activating. <strong>7 of 7 sections complete</strong>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <button onClick={handlePrevious} className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600">
          Previous
        </button>
        <button className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600">
          Activate policy
        </button>
      </div>
    </div>
  );

  // Render the current step
  const renderStep = () => {
    switch (activeStep) {
      case 0: return renderGeneralInfo();
      case 1: return renderFileType();
      case 2: return renderApplication();
      case 3: return renderConditions();
      case 4: return renderChannels();
      case 5: return renderSeverity();
      case 6: return renderReview();
      default: return null;
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen p-6">
      {/* Header */}
      <header className="flex justify-end items-center mb-6">
        <div className="flex items-center gap-4">
          <span className="text-sm text-green-400">● System Updated</span>
          <span className="text-sm text-gray-400">Last Updated: 24 March 2026</span>
        </div>
      </header>

      {/* Page Title */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Create Network Policy</h2>
        <p className="text-sm text-gray-400">Configure policy, source, destination, control details.</p>
      </div>

      {/* Steps Navigation */}
      <div className="flex justify-between items-center mb-8">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-medium ${
                activeStep > index
                  ? "bg-blue-600 text-white"
                  : activeStep === index
                  ? "bg-blue-400 text-white"
                  : "bg-gray-700 text-gray-400"
              }`}
            >
              {activeStep > index ? "✅" : step.icon}
            </div>
            <span className={`ml-2 text-sm ${activeStep >= index ? "text-white" : "text-gray-400"}`}>
              {step.label}
            </span>
            {index < steps.length - 1 && (
              <div className={`w-16 h-0.5 mx-2 ${activeStep > index ? "bg-blue-600" : "bg-gray-700"}`} />
            )}
          </div>
        ))}
        <span className="text-sm text-gray-400 ml-4">Step {activeStep + 1} of 7</span>
      </div>

      {/* Render Current Step */}
      {renderStep()}
    </div>
  );
};

export default CreateNetworkPolicy;