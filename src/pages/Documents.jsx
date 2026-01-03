import { useState } from 'react';
import { FileText, Folder, ChevronRight, Home, ArrowLeft } from 'lucide-react';
import PdfViewer from '../components/PdfViewer';

const Documents = () => {
    // 0 = root, strings = folder IDs
    const [currentPath, setCurrentPath] = useState(['root']);
    const [selectedFile, setSelectedFile] = useState(null);

    // Helper to generate file object
    const createFile = (id, folderName, fileName) => ({
        id,
        type: 'file',
        title: fileName.replace('.pdf', '').replace(/_/g, ' ').replace(/AICTE/g, '').replace(/Data Structure/g, 'DS').trim(), // Make title readable
        date: "2024",
        size: "PDF",
        url: `/documents/CS/${folderName}/${fileName}`
    });

    const fileSystem = {
        root: {
            id: 'root',
            name: 'Home',
            children: ['dsa', 'deld', 'math3', 'os', 'ppl']
        },
        dsa: {
            id: 'dsa',
            type: 'folder',
            name: 'Data Structural & Algorithms',
            children: [
                'dsa_2020_nov_dec', 'dsa_2021_nov_dec', 'dsa_2022_apr_may',
                'dsa_2022_nov_dec', 'dsa_2023_apr_may', 'dsa_2023_nov_dec',
                'dsa_2024_apr_may', 'dsa_2024_nov_dec', 'dsa_2025_apr_may'
            ]
        },
        deld: {
            id: 'deld',
            type: 'folder',
            name: 'Digital Electronics & Logic Design',
            children: [
                'deld_2020', 'deld_2021', 'deld_2022_apr', 'deld_2022_nov',
                'deld_2023', 'deld_2024_apr', 'deld_2024_nov', 'deld_2025'
            ]
        },
        math3: {
            id: 'math3',
            type: 'folder',
            name: 'Mathematics-III',
            children: [
                'math3_2020', 'math3_2021_apr', 'math3_2021_nov',
                'math3_2022_nov', 'math3_2022_apr', 'math3_2023_apr',
                'math3_2023_nov', 'math3_2024_apr', 'math3_2024_nov'
            ]
        },
        os: {
            id: 'os',
            type: 'folder',
            name: 'Operating System',
            children: [
                'os_2020', 'os_2021_apr', 'os_2021_nov', 'os_2022_apr',
                'os_2022_nov', 'os_2023_apr', 'os_2023_nov', 'os_2024_apr', 'os_2024_nov'
            ]
        },
        ppl: {
            id: 'ppl',
            type: 'folder',
            name: 'Principal of Programming Languages',
            children: [
                'ppl_2020', 'ppl_2021_apr', 'ppl_2021_nov', 'ppl_2022_apr',
                'ppl_2022_nov', 'ppl_2023_apr', 'ppl_2023_nov', 'ppl_2024_apr',
                'ppl_2024_nov', 'ppl_2025'
            ]
        },

        // DSA Files - Updated folder path: Data_Structures_Algorithms
        dsa_2020_nov_dec: createFile('dsa_2020_nov_dec', 'Data_Structures_Algorithms', '2020_Nov-Dec_Data_Structural_and_Algorithms_AICTE.pdf'),
        dsa_2021_nov_dec: createFile('dsa_2021_nov_dec', 'Data_Structures_Algorithms', '2021_Nov-Dec_Data_Structural_and_Algorithms_AICTE.pdf'),
        dsa_2022_apr_may: createFile('dsa_2022_apr_may', 'Data_Structures_Algorithms', '2022_Apr._May_Data_Structure_and_Algorithms_AICTE.pdf'),
        dsa_2022_nov_dec: createFile('dsa_2022_nov_dec', 'Data_Structures_Algorithms', '2022_Nov-Dec_Data_Structural_and_Algorithms_AICTE.pdf'),
        dsa_2023_apr_may: createFile('dsa_2023_apr_may', 'Data_Structures_Algorithms', '2023_Apr-May-_Data_Structure_and_Algorithms_AICTE.pdf'),
        dsa_2023_nov_dec: createFile('dsa_2023_nov_dec', 'Data_Structures_Algorithms', '2023_Nov-Dec_Data_Structural_and_Algorithms_AICTE.pdf'),
        dsa_2024_apr_may: createFile('dsa_2024_apr_may', 'Data_Structures_Algorithms', '2024_Apr-May-_Data_Structure_and_Algorithms_AICTE.pdf'),
        dsa_2024_nov_dec: createFile('dsa_2024_nov_dec', 'Data_Structures_Algorithms', '2024_Nov-Dec_Data_Structural_and_Algorithms_AICTE.pdf'),
        dsa_2025_apr_may: createFile('dsa_2025_apr_may', 'Data_Structures_Algorithms', '2025_Apr-May-_Data_Structure_and_Algorithms_AICTE.pdf'),

        // DELD Files - Updated folder path: Digital_Electronics_Logic_Design
        deld_2020: createFile('deld_2020', 'Digital_Electronics_Logic_Design', '2020_Nov-Dec_Digital_Electronics_and_Logic_Design_AICTE.pdf'),
        deld_2021: createFile('deld_2021', 'Digital_Electronics_Logic_Design', '2021-Nov-Dec_Digital_Electronicand_Logic_Design_AICTE.pdf'),
        deld_2022_apr: createFile('deld_2022_apr', 'Digital_Electronics_Logic_Design', '2022-Apr-May_Digital_Electronicand_Logic_Design_AICTE.pdf'),
        deld_2022_nov: createFile('deld_2022_nov', 'Digital_Electronics_Logic_Design', '2022-Nov-Dec_Digital_Electronicand_Logic_Design_AICTE.pdf'),
        deld_2023: createFile('deld_2023', 'Digital_Electronics_Logic_Design', '2023_Apr-May-Digital_Electronicand_Logic_Design_AICTE.pdf'),
        deld_2024_apr: createFile('deld_2024_apr', 'Digital_Electronics_Logic_Design', '2024_Apr-May-Digital_Electronicand_Logic_Design_AICTE.pdf'),
        deld_2024_nov: createFile('deld_2024_nov', 'Digital_Electronics_Logic_Design', '2024-Nov-Dec_Digital_Electronicand_Logic_Design_AICTE.pdf'),
        deld_2025: createFile('deld_2025', 'Digital_Electronics_Logic_Design', '2025_Apr-May-Digital_Electronicand_Logic_Design_AICTE.pdf'),

        // Math 3 Files - Updated folder path: Mathematics-III
        math3_2020: createFile('math3_2020', 'Mathematics-III', '2020_Nov-Dec_Mathematics-III_AICTE_.pdf'),
        math3_2021_apr: createFile('math3_2021_apr', 'Mathematics-III', '2021_Apr-May_Mathematics-III_AICTE_.pdf'),
        math3_2021_nov: createFile('math3_2021_nov', 'Mathematics-III', '2021_Nov-Dec_Mathematics-III_AICTE.pdf'),
        math3_2022_nov: createFile('math3_2022_nov', 'Mathematics-III', '2022_Nov-Dec_Mathematics-III_AICTE.pdf'),
        math3_2022_apr: createFile('math3_2022_apr', 'Mathematics-III', '2022-Apr._May_Mathematics-III_AICTE.pdf'),
        math3_2023_apr: createFile('math3_2023_apr', 'Mathematics-III', '2023_Apr-May-_Mathematics-III_AICTE.pdf'),
        math3_2023_nov: createFile('math3_2023_nov', 'Mathematics-III', '2023_Nov-Dec_Mathematics-III_AICTE.pdf'),
        math3_2024_apr: createFile('math3_2024_apr', 'Mathematics-III', '2024_Apr-May-_Mathematics-III_AICTE.pdf'),
        math3_2024_nov: createFile('math3_2024_nov', 'Mathematics-III', '2024_Nov-Dec_Mathematics-III_AICTE.pdf'),

        // OS Files - Updated folder path: Operating_System
        os_2020: createFile('os_2020', 'Operating_System', '2020_Nov-Dec_Operating_System_AICTE.pdf'),
        os_2021_apr: createFile('os_2021_apr', 'Operating_System', '2021_Apr-May_Operating_System_AICTE.pdf'),
        os_2021_nov: createFile('os_2021_nov', 'Operating_System', '2021_Nov-Dec_Operating_System_AICTE.pdf'),
        os_2022_apr: createFile('os_2022_apr', 'Operating_System', '2022_Apr-May_Operating_Systems_AICTE_.pdf'),
        os_2022_nov: createFile('os_2022_nov', 'Operating_System', '2022_Nov-Dec_Operating_System_AICTE.pdf'),
        os_2023_apr: createFile('os_2023_apr', 'Operating_System', '2023_Apr-May-Operating_Systems_AICTE.pdf'),
        os_2023_nov: createFile('os_2023_nov', 'Operating_System', '2023_Nov-Dec_Operating_System_AICTE.pdf'),
        os_2024_apr: createFile('os_2024_apr', 'Operating_System', '2024_Apr-May-Operating_Systems_AICTE.pdf'),
        os_2024_nov: createFile('os_2024_nov', 'Operating_System', '2024_Nov-Dec_Operating_System_AICTE.pdf'),

        // PPL Files - Updated folder path: Principal_of_Programming_Languages
        ppl_2020: createFile('ppl_2020', 'Principal_of_Programming_Languages', '2020_Nov-Dec_Principal_of_Programming_Language_AICTE.pdf'),
        ppl_2021_apr: createFile('ppl_2021_apr', 'Principal_of_Programming_Languages', '2021_Apr-May-Principal_of_Programming_Language_AICT.pdf'),
        ppl_2021_nov: createFile('ppl_2021_nov', 'Principal_of_Programming_Languages', '2021_Nov-_Dec_Principal_of_Programming_Language_AICTE.pdf'),
        ppl_2022_apr: createFile('ppl_2022_apr', 'Principal_of_Programming_Languages', '2022_Apr-May-Principal_of_Programming_Language_AICT.pdf'),
        ppl_2022_nov: createFile('ppl_2022_nov', 'Principal_of_Programming_Languages', '2022_Nov-_Dec_Principal_of_Programming_Language_AICTE.pdf'),
        ppl_2023_apr: createFile('ppl_2023_apr', 'Principal_of_Programming_Languages', '2023_Apr-May-Principles_of_Programming_Languages_AICTE.pdf'),
        ppl_2023_nov: createFile('ppl_2023_nov', 'Principal_of_Programming_Languages', '2023_Nov-_Dec_Principal_of_Programming_Language_AICTE.pdf'),
        ppl_2024_apr: createFile('ppl_2024_apr', 'Principal_of_Programming_Languages', '2024_Apr-May-Principles_of_Programming_Languages_AICTE.pdf'),
        ppl_2024_nov: createFile('ppl_2024_nov', 'Principal_of_Programming_Languages', '2024_Nov-_Dec_Principal_of_Programming_Language_AICTE.pdf'),
        ppl_2025: createFile('ppl_2025', 'Principal_of_Programming_Languages', '2025_Apr-May-Principles_of_Programming_Languages_AICTE.pdf'),
    };

    const currentFolderId = currentPath[currentPath.length - 1];
    const currentFolder = fileSystem[currentFolderId];

    const handleNavigate = (id) => {
        const item = fileSystem[id];
        if (item.type === 'folder') {
            setCurrentPath([...currentPath, id]);
            setSelectedFile(null);
        } else {
            setSelectedFile(item);
        }
    };

    const handleBack = () => {
        if (currentPath.length > 1) {
            setCurrentPath(currentPath.slice(0, -1));
            setSelectedFile(null);
        }
    };

    const handleBreadcrumbClick = (index) => {
        setCurrentPath(currentPath.slice(0, index + 1));
        setSelectedFile(null);
    };

    return (
        <div className="h-[calc(100vh-4rem)] flex overflow-hidden">
            {/* Sidebar / File Browser */}
            <div className="w-96 bg-brand-surface border-r border-brand-dark/20 flex flex-col flex-shrink-0">
                {/* Header & Breadcrumbs */}
                <div className="p-4 border-b border-brand-dark/20 sticky top-0 bg-brand-surface z-10 transition-all duration-300">
                    <div className="flex items-center gap-2 mb-4">
                        {currentPath.length > 1 && (
                            <button onClick={handleBack} className="p-1 hover:bg-brand-bg rounded-full transition-colors">
                                <ArrowLeft className="w-5 h-5 text-brand" />
                            </button>
                        )}
                        <h2 className="text-lg font-semibold text-white">Files</h2>
                    </div>

                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-1 text-sm text-brand-text-muted overflow-x-auto pb-2 scrollbar-none">
                        {currentPath.map((folderId, index) => (
                            <div key={folderId} className="flex items-center whitespace-nowrap">
                                <button
                                    onClick={() => handleBreadcrumbClick(index)}
                                    className={`hover:text-brand transition-colors ${index === currentPath.length - 1 ? 'text-white font-medium' : ''}`}
                                >
                                    {fileSystem[folderId]?.name || folderId}
                                </button>
                                {index < currentPath.length - 1 && <ChevronRight className="w-4 h-4 mx-1 opacity-50" />}
                            </div>
                        ))}
                    </div>
                </div>

                {/* File List */}
                <div className="flex-1 overflow-y-auto p-2">
                    {currentFolder?.children.map(childId => {
                        const item = fileSystem[childId];
                        const isSelected = selectedFile?.id === item.id;

                        return (
                            <button
                                key={item.id}
                                onClick={() => handleNavigate(item.id)}
                                className={`w-full text-left p-3 rounded-lg flex items-center gap-3 mb-1 transition-all group ${isSelected
                                    ? 'bg-brand/10 border border-brand/20 text-brand'
                                    : 'hover:bg-brand-bg text-gray-300 border border-transparent'
                                    }`}
                            >
                                <div className={`p-2 rounded-lg transition-colors ${item.type === 'folder'
                                    ? 'bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20'
                                    : isSelected ? 'bg-brand text-black' : 'bg-brand-bg text-brand-text-muted group-hover:text-white'
                                    }`}>
                                    {item.type === 'folder' ? <Folder className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className={`font-medium truncate ${isSelected ? 'text-brand' : 'text-gray-200'}`}>
                                        {item.type === 'folder' ? item.name : item.title}
                                    </p>
                                    {item.type === 'file' && (
                                        <div className="flex gap-3 mt-0.5 text-xs text-brand-text-muted/70">
                                            <span>{item.date}</span>
                                        </div>
                                    )}
                                </div>

                                {item.type === 'folder' && <ChevronRight className="w-4 h-4 opacity-30" />}
                            </button>
                        );
                    })}

                    {currentFolder?.children.length === 0 && (
                        <div className="text-center py-10 text-brand-text-muted opacity-50">
                            <Folder className="w-12 h-12 mx-auto mb-2" />
                            <p>Empty Folder</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content / Viewer */}
            <div className="flex-1 bg-black p-4 md:p-6 overflow-hidden flex flex-col">
                <div className="h-full bg-brand-surface/50 rounded-xl border border-brand/10 backdrop-blur-sm overflow-hidden relative">
                    {selectedFile ? (
                        selectedFile.url !== '#' ? (
                            <PdfViewer url={selectedFile.url} />
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-brand-text-muted p-8 text-center">
                                <FileText className="w-16 h-16 mb-4 opacity-50" />
                                <h3 className="text-xl font-medium text-white mb-2">{selectedFile.title}</h3>
                                <p>Preview not available.</p>
                                <p className="text-xs mt-4 opacity-50">ID: {selectedFile.id}</p>
                            </div>
                        )
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-brand-text-muted">
                            <div className="w-24 h-24 bg-brand-surface rounded-full flex items-center justify-center mb-6 animate-pulse">
                                <Folder className="w-10 h-10 opacity-30" />
                            </div>
                            <p className="text-xl font-medium">Select a file to view</p>
                            <p className="text-sm mt-2">Navigate through folders on the left</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Documents;
