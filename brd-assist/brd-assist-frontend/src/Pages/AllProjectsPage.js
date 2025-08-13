import React, { useState } from "react";
import "./AllProjectsPage.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Loader } from "lucide-react";

const SearchIcon = () => (
	<svg
		className="search-icon"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
	>
		<circle cx="11" cy="11" r="8" />
		<path d="M21 21l-4.35-4.35" />
	</svg>
);

const PlusIcon = () => (
	<svg
		className="icon"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
	>
		<path d="M12 5v14M5 12h14" />
	</svg>
);

const BackIcon = () => (
	<svg
		className="icon"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
	>
		<path d="M19 12H5M12 19l-7-7 7-7" />
	</svg>
);

const CloseIcon = () => (
	<svg
		className="icon"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
	>
		<path d="M6 18L18 6M6 6l12 12" />
	</svg>
);

const NewProjectModal = ({ onClose }) => {
	const [projectName, setProjectName] = useState("");
	const [additionalContent, setAdditionalContent] = useState("");
	const [uploadedFiles, setUploadedFiles] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [progress, setProgress] = useState(0); // For progress tracking
	const [progressMessage, setProgressMessage] = useState(""); // Message for progress
	const [isIndeterminate, setIsIndeterminate] = useState(false);
	const navigate = useNavigate();

	const handleDragOver = (e) => {
		e.preventDefault();
	};

	const handleDrop = (e) => {
		e.preventDefault();
		const files = Array.from(e.dataTransfer.files);
		setUploadedFiles([...uploadedFiles, ...files]);
	};

	const handleFileSelect = (e) => {
		const files = Array.from(e.target.files);
		setUploadedFiles([...uploadedFiles, ...files]);
	};

	// const handleProgressUpdates = () => {
	//   setIsIndeterminate(false); // Set to determinate progress
	//   setProgress(0); // Start at 0
	//   setProgressMessage("Initializing...");

	//   let currentProgress = 0;
	//   const progressInterval = setInterval(() => {
	//     currentProgress += 10; // Increment progress by 10
	//     setProgress(currentProgress);

	//     // Update progress message dynamically
	//     if (currentProgress < 30) {
	//       setProgressMessage("Fetching scenarios...");
	//     } else if (currentProgress < 70) {
	//       setProgressMessage("Uploading files...");
	//     } else if (currentProgress < 100) {
	//       setProgressMessage("Finalizing...");
	//     }

	//     if (currentProgress >= 100) {
	//       clearInterval(progressInterval); // Clear interval when progress is complete
	//       setProgressMessage("Complete!");
	//     }
	//   }, 1000); // Update every second
	// };

	const handleCreateProject = async () => {
		setIsLoading(true);
		setProgress(0); // Start at 0%

		const formData = new FormData();
		formData.append("projectName", projectName);
		formData.append("additionalContent", additionalContent);

		uploadedFiles.forEach((file, index) => {
			formData.append(`file_${index}`, file);
		});

		try {
			const response = await axios.post(
				// "https://brdgeneration-hyaqcahxe8hqgth6.eastus-01.azurewebsites.net/upload",
				// brdgeneration-hyaqcahxe8hqgth6.eastus-01.azurewebsites.net
				"http://127.0.0.1:5000/upload",
				formData,
				{
					headers: {
						"Content-Type": "multipart/form-data",
					},
					// Track upload progress
					onUploadProgress: (progressEvent) => {
						const uploadPercentage = Math.round(
							(progressEvent.loaded /
								(progressEvent.total || 1)) *
								50
						);
						setProgress(uploadPercentage);
					},
					// Track download progress
					onDownloadProgress: (progressEvent) => {
						const downloadPercentage = Math.round(
							50 +
								(progressEvent.loaded / progressEvent.total) *
									50
						);
						if (downloadPercentage > 99) {
							setIsIndeterminate(true); // If progress stalls at 99%
						} else {
							setIsIndeterminate(false);
							setProgress(downloadPercentage);
						}
					},
				}
			);

			const { entities } = response.data;
			console.log("Entities from backend:", entities);

			setProgress(100); // Ensure it reaches 100%
			setIsLoading(false);
			// Navigate to the next page with the entities
			navigate("/new-project", { state: { projectName, entities, uploadedFiles } });

			onClose();
		} catch (error) {
			console.error("Error creating project:", error);
			setIsLoading(false);
			setProgress(0); // Reset on error
		}
	};

	// const navigate = useNavigate();

	const [showSharepointPopup, setShowSharepointPopup] = useState(false);

	return (
		<div className="modal-overlay">
			<div className="modal-content">
				<div className="modal-header">
					<div className="modal-title">
						<span>New Project</span>
					</div>
					<button onClick={onClose} className="close-button">
						<CloseIcon />
					</button>
				</div>

				<div className="modal-body">
					<div className="form-group">
						<label>Project Name</label>
						<input
							type="text"
							value={projectName}
							onChange={(e) => setProjectName(e.target.value)}
							className="input-field"
						/>
					</div>

					<div className="form-group">
						<label>Additional Context</label>
						<textarea
							value={additionalContent}
							onChange={(e) =>
								setAdditionalContent(e.target.value)
							}
							placeholder="Provide additional context about documents being uploaded"
							className="textarea-field"
						/>
					</div>

					<div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
						<button
							type="button"
							style={{
								backgroundColor: "#0078d4",
								color: "#fff",
								padding: "10px 24px",
								border: "none",
								borderRadius: "4px",
								cursor: "pointer",
								fontWeight: "bold",
								fontSize: "16px",
							}}
							onClick={() => setShowSharepointPopup(true)}
						>
							Connect to Sharepoint
						</button>
					</div>

					{showSharepointPopup && (
						<div className="modal-overlay" style={{ zIndex: 9999 }}>
							<div className="modal-content" style={{ textAlign: "center", padding: "40px", position: "relative" }}>
								<button
									onClick={() => setShowSharepointPopup(false)}
									style={{
										position: "absolute",
										top: "16px",
										right: "16px",
										background: "none",
										border: "none",
										cursor: "pointer",
										fontSize: "24px",
									}}
									aria-label="Close"
								>
									<CloseIcon />
								</button>
								<div style={{ marginBottom: "20px" }}>
									<Loader className="loading-spinner" style={{ animation: "spin 1s linear infinite", fontSize: "48px" }} />
								</div>
								<p style={{ fontSize: "18px", fontWeight: "bold" }}>
									Connecting to Driscoll's Sharepoint
								</p>
							</div>
						</div>
					)}

					<div className="form-group">
						<label>File Upload</label>
						<div
							className="file-upload-area"
							onDragOver={handleDragOver}
							onDrop={handleDrop}
						>
							<p>Drag and drop your files here</p>
							<p>or</p>
							<label className="file-upload-button">
								Choose your files
								<input
									type="file"
									multiple
									onChange={handleFileSelect}
									style={{ display: "none" }}
								/>
							</label>
						</div>
						{uploadedFiles.length > 0 && (
							<div className="uploaded-files">
								<p>
									{uploadedFiles
										.map((file) => file.name)
										.join(", ")}
								</p>
							</div>
						)}
					</div>

					<button
						onClick={handleCreateProject}
						className="create-project-button"
					>
						{isLoading ? (
							<div className="modal-overlay2">
								<div className="modal-content2">
									<div className="progress-bar">
										<div
											className={`progress-fill ${
												isIndeterminate
													? "progress-indeterminate"
													: ""
											}`}
											style={{ width: `${progress}%` }}
										></div>
									</div>
									<p>
										{progress < 30
											? "Reading Documents"
											: progress < 60
											? "Extracting Content"
											: progress < 70
											? "Creating Project"
											: progress < 80
											? "Finalising"
											: "Complete!"}
									</p>
								</div>
							</div>
						) : (
							"Create Project"
						)}
					</button>
				</div>
			</div>
		</div>
	);
};

const AllProjectsPage = () => {
	const [showModal, setShowModal] = useState(false);
	const projectData = [
		{ id: "BRD1", tag: "Tag", date: "Jan 2, 2024", creator: "Jane Doe" },
		{ id: "BRD2", tag: "Tag", date: "Jan 20, 2024", creator: "Jane Doe" },
		{ id: "BRD3", tag: "Tag", date: "Feb 12, 2024", creator: "Jane Doe" },
		{ id: "BRD4", tag: "Tag", date: "Mar 28, 2024", creator: "Jane Doe" },
		{ id: "BRD5", tag: "Tag", date: "April 10, 2024", creator: "Jane Doe" },
	];

	return (
		<div className="main-content">
			{/* Anaplan logo centered above the title header */}
			<div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
				<img
					src="data:image/png;base64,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"
					alt="Anaplan Logo"
					style={{ height: "60px" }}
				/>
			</div>

			<div className="content-header">
				<h2>All Projects</h2>
				<button
					className="new-project-button"
					onClick={() => setShowModal(true)}
				>
					<PlusIcon />
					New Project
				</button>
			</div>

			<div className="project-search">
				<SearchIcon />
				<input
					type="text"
					placeholder="Search for projects"
					className="search-input"
				/>
			</div>

			<div className="project-table">
				<div className="table-header">
					<div>Test Case</div>
					<div>Tag</div>
					<div>Date Created</div>
					<div>Created By</div>
				</div>

				{projectData.map((project) => (
					<div key={project.id} className="table-row">
						<div className="project-id">{project.id}</div>
						<div>{project.tag}</div>
						<div>{project.date}</div>
						<div>{project.creator}</div>
					</div>
				))}
			</div>

			{showModal && (
				<NewProjectModal onClose={() => setShowModal(false)} />
			)}
			
		</div>
	);
};

export default AllProjectsPage;
