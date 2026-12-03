/**
 * Dashboard de Evaluación Revit - Client-Side App Logic with History & Comparison
 */

document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'revit_eval_history_v1';

  // DOM Elements - Navigation & Sidebar
  const sidebar = document.getElementById('sidebar');
  const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
  const navHome = document.getElementById('navHome');
  const navHistory = document.getElementById('navHistory');
  const navCompare = document.getElementById('navCompare');
  const navManual = document.getElementById('navManual');
  const historyBadge = document.getElementById('historyBadge');

  // DOM Elements - Views
  const viewHome = document.getElementById('viewHome');
  const viewHistory = document.getElementById('viewHistory');
  const viewCompare = document.getElementById('viewCompare');
  const viewManual = document.getElementById('viewManual');

  // DOM Elements - Home / Upload
  const fileInput = document.getElementById('fileInput');
  const fileInputHeader = document.getElementById('fileInputHeader');
  const dropzone = document.getElementById('dropzone');
  const uploadSection = document.getElementById('uploadSection');
  const dashboardView = document.getElementById('dashboardView');
  const candidateBanner = document.getElementById('candidateBanner');
  const candidateNameEl = document.getElementById('candidateName');
  const reuploadHeaderBtn = document.getElementById('reuploadHeaderBtn');
  const loadSampleBtn = document.getElementById('loadSampleBtn');

  // Selected Excel Status & General Process Button
  const selectedExcelStatus = document.getElementById('selectedExcelStatus');
  const selectedCandidateName = document.getElementById('selectedCandidateName');
  const btnChangeExcel = document.getElementById('btnChangeExcel');
  const btnProcessAndLoad = document.getElementById('btnProcessAndLoad');

  // Alert, Theme & Settings
  const errorAlert = document.getElementById('errorAlert');
  const errorMessage = document.getElementById('errorMessage');
  const closeErrorBtn = document.getElementById('closeErrorBtn');
  const successAlert = document.getElementById('successAlert');
  const successMessage = document.getElementById('successMessage');
  const closeSuccessBtn = document.getElementById('closeSuccessBtn');
  
  // Settings Modal Elements
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsModal = document.getElementById('settingsModal');
  const closeSettingsModalBtn = document.getElementById('closeSettingsModalBtn');
  const closeSettingsModalFooterBtn = document.getElementById('closeSettingsModalFooterBtn');
  const darkModeToggleSwitch = document.getElementById('darkModeToggleSwitch');
  const yearsToggleContainer = document.getElementById('yearsToggleContainer');

  // Home Circle Gauge & Summary Elements
  const valModelado = document.getElementById('valModelado');
  const valCalidad = document.getElementById('valCalidad');
  const valSalud = document.getElementById('valSalud');
  const ringGeneral = document.getElementById('ringGeneral');
  const chartTextGeneral = document.getElementById('chartTextGeneral');
  const ringModelado = document.getElementById('ringModelado');
  const chartTextModelado = document.getElementById('chartTextModelado');
  const ringCalidad = document.getElementById('ringCalidad');
  const chartTextCalidad = document.getElementById('chartTextCalidad');
  const ringSalud = document.getElementById('ringSalud');
  const chartTextSalud = document.getElementById('chartTextSalud');

  // Planos & PDF Elements
  const ringPlanos = document.getElementById('ringPlanos');
  const chartTextPlanos = document.getElementById('chartTextPlanos');
  const planosScoreInput = document.getElementById('planosScoreInput');
  const pdfFileInput = document.getElementById('pdfFileInput');
  const attachedPdfList = document.getElementById('attachedPdfList');
  const activeCandidateControls = document.getElementById('activeCandidateControls');
  const btnViewCurrentDashboard = document.getElementById('btnViewCurrentDashboard');
  const planosDisplayGrid = document.getElementById('planosDisplayGrid');
  const btnAddCandidatePdf = document.getElementById('btnAddCandidatePdf');
  const addCandidatePdfInput = document.getElementById('addCandidatePdfInput');

  // PDF Preview Modal
  const pdfModal = document.getElementById('pdfModal');
  const pdfModalTitle = document.getElementById('pdfModalTitle');
  const closePdfModalBtn = document.getElementById('closePdfModalBtn');
  const closePdfModalFooterBtn = document.getElementById('closePdfModalFooterBtn');
  const pdfModalIframe = document.getElementById('pdfModalIframe');
  const downloadPdfModalBtn = document.getElementById('downloadPdfModalBtn');

  // Home Detail Container Lists & Counts
  const listModelado = document.getElementById('listModelado');
  const listCalidad = document.getElementById('listCalidad');
  const listSalud = document.getElementById('listSalud');
  const countModelado = document.getElementById('countModelado');
  const countCalidad = document.getElementById('countCalidad');
  const countSalud = document.getElementById('countSalud');

  // History View & Filter Elements
  const historyGrid = document.getElementById('historyGrid');
  const historyEmpty = document.getElementById('historyEmpty');
  const historySearchInput = document.getElementById('historySearchInput');
  const historyDeptFilter = document.getElementById('historyDeptFilter');
  const historyConceptSelect = document.getElementById('historyConceptSelect');
  const historyOrderSelect = document.getElementById('historyOrderSelect');
  const clearHistoryBtn = document.getElementById('clearHistoryBtn');
  const exportHistoryExcelBtn = document.getElementById('exportHistoryExcelBtn');
  const exportHistoryPdfBtn = document.getElementById('exportHistoryPdfBtn');
  const btnGoHomeFromHistory = document.getElementById('btnGoHomeFromHistory');



  // Department Elements
  const departmentSelect = document.getElementById('departmentSelect');
  const candidateDeptBadge = document.getElementById('candidateDeptBadge');


  // Compare View Elements
  const compareCandA = document.getElementById('compareCandA');
  const compareCandB = document.getElementById('compareCandB');
  const compareResultsView = document.getElementById('compareResultsView');
  const comparePlaceholder = document.getElementById('comparePlaceholder');

  // Compare Vertical Bars & Percentage Pills
  const barCompGeneralA = document.getElementById('barCompGeneralA');
  const barCompGeneralB = document.getElementById('barCompGeneralB');
  const valCompGeneralA = document.getElementById('valCompGeneralA');
  const valCompGeneralB = document.getElementById('valCompGeneralB');

  const barCompModeladoA = document.getElementById('barCompModeladoA');
  const barCompModeladoB = document.getElementById('barCompModeladoB');
  const valCompModeladoA = document.getElementById('valCompModeladoA');
  const valCompModeladoB = document.getElementById('valCompModeladoB');

  const barCompCalidadA = document.getElementById('barCompCalidadA');
  const barCompCalidadB = document.getElementById('barCompCalidadB');
  const valCompCalidadA = document.getElementById('valCompCalidadA');
  const valCompCalidadB = document.getElementById('valCompCalidadB');

  const barCompSaludA = document.getElementById('barCompSaludA');
  const barCompSaludB = document.getElementById('barCompSaludB');
  const valCompSaludA = document.getElementById('valCompSaludA');
  const valCompSaludB = document.getElementById('valCompSaludB');

  const barCompPlanosA = document.getElementById('barCompPlanosA');
  const barCompPlanosB = document.getElementById('barCompPlanosB');
  const valCompPlanosA = document.getElementById('valCompPlanosA');
  const valCompPlanosB = document.getElementById('valCompPlanosB');

  // Compare Detail Container Lists & Symbology
  const symbologySummaryNameA = document.getElementById('symbologySummaryNameA');
  const symbologySummaryNameB = document.getElementById('symbologySummaryNameB');
  const symbologyNameA = document.getElementById('symbologyNameA');
  const symbologyNameB = document.getElementById('symbologyNameB');
  const compareListModelado = document.getElementById('compareListModelado');
  const compareListCalidad = document.getElementById('compareListCalidad');
  const compareListSalud = document.getElementById('compareListSalud');

  // Currently Active Evaluation Candidate State
  let activeCandidateData = {
    candidateName: '',
    department: '',
    sheetsData: null,
    planosScore: null,
    pdfFiles: []
  };


  let pendingWorkbookData = null; // Stores { candidateName, sheetsData } before pressing btnProcessAndLoad

  // Initialize App
  initApp();

  function initApp() {
    let savedTheme = 'light';
    try {
      savedTheme = localStorage.getItem('exdis_theme') || 'light';
    } catch(e){}
    document.body.setAttribute('data-theme', savedTheme);

    setupNavigation();
    setupEventListeners();
    updateHistoryUI();
    updateCompareDropdowns();
  }

  /* ==========================================================================
     Navigation & View Switching
     ========================================================================== */
  function setupNavigation() {
    // Sidebar collapse toggle
    if (sidebarToggleBtn) {
      sidebarToggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
      });
    }

    // View tab switching
    const navItems = [navHome, navHistory, navCompare, navManual];
    navItems.forEach(item => {
      if (item) {
        item.addEventListener('click', (e) => {
          e.preventDefault();
          const targetView = item.getAttribute('data-view');
          if (targetView === 'home') {
            resetUploadForm();
          }
          switchView(targetView);
        });
      }
    });

    if (btnGoHomeFromHistory) {
      btnGoHomeFromHistory.addEventListener('click', () => {
        resetUploadForm();
        switchView('home');
      });
    }
  }

  function switchView(viewName) {
    // Update active nav link
    [navHome, navHistory, navCompare, navManual].forEach(item => {
      if (item) {
        const itemTarget = item.getAttribute('data-view');
        if (itemTarget === viewName) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      }
    });

    // Hide all views
    viewHome.style.display = 'none';
    viewHistory.style.display = 'none';
    viewCompare.style.display = 'none';
    if (viewManual) viewManual.style.display = 'none';

    // Show target view
    if (viewName === 'home') {
      viewHome.style.display = 'flex';
      if (dashboardView && dashboardView.style.display === 'flex') {
        // Keep candidate dashboard visible if user is viewing a candidate
      } else {
        uploadSection.style.display = 'block';
        if (pendingWorkbookData) {
          if (selectedExcelStatus) selectedExcelStatus.style.display = 'flex';
          if (selectedCandidateName) selectedCandidateName.textContent = pendingWorkbookData.candidateName;
        }
      }
    } else if (viewName === 'history') {
      viewHistory.style.display = 'flex';
      updateHistoryUI();
    } else if (viewName === 'compare') {
      viewCompare.style.display = 'flex';
      updateCompareDropdowns();
    } else if (viewName === 'manual') {
      if (viewManual) viewManual.style.display = 'flex';
    }
  }

  function resetUploadForm() {
    pendingWorkbookData = null;
    activeCandidateData = {
      candidateName: '',
      department: '',
      sheetsData: null,
      planosScore: null,
      pdfFiles: []
    };
    if (departmentSelect) {
      departmentSelect.value = '';
      departmentSelect.style.borderColor = '';
    }
    if (candidateDeptBadge) candidateDeptBadge.style.display = 'none';
    if (selectedExcelStatus) selectedExcelStatus.style.display = 'none';
    if (selectedCandidateName) selectedCandidateName.textContent = '-';
    if (planosScoreInput) {
      planosScoreInput.value = '';
      planosScoreInput.style.borderColor = '';
    }
    if (fileInput) fileInput.value = '';
    if (fileInputHeader) fileInputHeader.value = '';
    if (pdfFileInput) pdfFileInput.value = '';
    if (attachedPdfList) attachedPdfList.innerHTML = '';
    hideError();
    hideSuccess();

    if (dashboardView) dashboardView.style.display = 'none';
    if (candidateBanner) candidateBanner.style.display = 'none';
    if (activeCandidateControls) activeCandidateControls.style.display = 'none';
    if (reuploadHeaderBtn) reuploadHeaderBtn.style.display = 'none';
    if (uploadSection) uploadSection.style.display = 'block';
  }


  /* ==========================================================================
     Event Listeners
     ========================================================================== */
  function setupEventListeners() {
    // Settings Button & Modal Handlers
    if (settingsBtn) {
      settingsBtn.addEventListener('click', () => {
        if (darkModeToggleSwitch) {
          darkModeToggleSwitch.checked = document.body.getAttribute('data-theme') === 'dark';
        }
        renderYearToggles();
        if (settingsModal) settingsModal.style.display = 'flex';
      });
    }

    if (darkModeToggleSwitch) {
      darkModeToggleSwitch.addEventListener('change', (e) => {
        const newTheme = e.target.checked ? 'dark' : 'light';
        document.body.setAttribute('data-theme', newTheme);
        try {
          localStorage.setItem('exdis_theme', newTheme);
        } catch (err) {}
      });
    }

    const closeSettings = () => {
      if (settingsModal) settingsModal.style.display = 'none';
    };

    if (closeSettingsModalBtn) closeSettingsModalBtn.addEventListener('click', closeSettings);
    if (closeSettingsModalFooterBtn) closeSettingsModalFooterBtn.addEventListener('click', closeSettings);
    if (settingsModal) {
      settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) closeSettings();
      });
    }

    // Close Alerts
    closeErrorBtn.addEventListener('click', hideError);
    if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', hideSuccess);

    // File inputs
    fileInput.addEventListener('change', (e) => handleFileSelect(e.target.files));
    fileInputHeader.addEventListener('change', (e) => handleFileSelect(e.target.files));

    // Drag and Drop
    ['dragenter', 'dragover'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.add('dragover');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.remove('dragover');
      }, false);
    });

    dropzone.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      handleFileSelect(dt.files);
    });

    // Load sample file
    if (loadSampleBtn) {
      loadSampleBtn.addEventListener('click', async () => {
        try {
          hideError();
          if (departmentSelect && !departmentSelect.value) {
            departmentSelect.value = 'Promociones';
            departmentSelect.style.borderColor = '';
          }
          const response = await fetch('HMO_CALIFICACION EXAM_EJEMPLO.xlsx');
          if (!response.ok) {
            showError('No se pudo encontrar el archivo de ejemplo.');
            return;
          }
          const arrayBuffer = await response.arrayBuffer();
          const data = new Uint8Array(arrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const candidateName = cleanCandidateName('HMO_CALIFICACION EXAM_EJEMPLO');
          processWorkbook(workbook, candidateName);
        } catch (err) {
          showError('Error al cargar el archivo de ejemplo.');
          console.error(err);
        }
      });
    }

    if (departmentSelect) {
      departmentSelect.addEventListener('change', () => {
        departmentSelect.style.borderColor = '';
      });
    }

    if (historyDeptFilter) {
      historyDeptFilter.addEventListener('change', updateHistoryUI);
    }
    if (historyConceptSelect) {
      historyConceptSelect.addEventListener('change', updateHistoryUI);
    }
    if (historyOrderSelect) {
      historyOrderSelect.addEventListener('change', updateHistoryUI);
    }



    // Re-upload Header Button -> Resets form and opens uploadSection
    if (reuploadHeaderBtn) {
      reuploadHeaderBtn.addEventListener('click', () => {
        resetUploadForm();
        switchView('home');
      });
    }

    // Planos Score Input Listener
    if (planosScoreInput) {
      planosScoreInput.addEventListener('input', () => {
        planosScoreInput.style.borderColor = '';
        const rawVal = planosScoreInput.value.trim();
        if (rawVal === '') {
          activeCandidateData.planosScore = null;
          return;
        }
        let val = parseInt(rawVal, 10);
        if (isNaN(val)) {
          activeCandidateData.planosScore = null;
          return;
        }
        val = Math.max(0, Math.min(100, val));
        
        activeCandidateData.planosScore = val;
        updateGaugeChart(document.getElementById('ringPlanos'), document.getElementById('chartTextPlanos'), `${val}%`);

        if (activeCandidateData.sheetsData) {
          const parsePctVal = (v) => {
            if (v === null || v === undefined || v === 'Sin dato') return null;
            if (typeof v === 'number') return v;
            const n = parseFloat(String(v).replace('%', '').trim());
            return isNaN(n) ? null : n;
          };
          const resumenRows = activeCandidateData.sheetsData['Resumen'] || [];
          let pMod = null, pCal = null, pSal = null;
          resumenRows.forEach(item => {
            const nameUpper = (item.concept || '').toUpperCase();
            if (nameUpper.includes('MODELADO')) pMod = parsePctVal(item.pctFormatted);
            else if (nameUpper.includes('CONOCIMIENTO') || nameUpper.includes('CALIDAD')) pCal = parsePctVal(item.pctFormatted);
            else if (nameUpper.includes('SALUD') || nameUpper.includes('LIMPIEZA')) pSal = parsePctVal(item.pctFormatted);
          });
          const validScores = [pMod, pCal, pSal, val].filter(v => v !== null);
          const avgScore = validScores.length > 0 ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length) : 0;
          updateGaugeChart(document.getElementById('ringGeneral'), document.getElementById('chartTextGeneral'), `${avgScore}%`);
        }

        if (activeCandidateData.candidateName && activeCandidateData.sheetsData) {
          saveToHistory(
            activeCandidateData.candidateName,
            activeCandidateData.sheetsData,
            activeCandidateData.planosScore,
            activeCandidateData.pdfFiles
          );
        }
      });
    }

    // PDF Files Input Listener
    if (pdfFileInput) {
      pdfFileInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        let loadedCount = 0;
        files.forEach(file => {
          if (!file.name.toLowerCase().endsWith('.pdf')) return;
          const reader = new FileReader();
          reader.onload = (evt) => {
            activeCandidateData.pdfFiles.push({
              name: file.name,
              size: file.size,
              dataUrl: evt.target.result
            });
            loadedCount++;
            if (loadedCount === files.length) {
              renderAttachedPdfList();
              renderPlanosDashboardGrid();
              if (activeCandidateData.candidateName && activeCandidateData.sheetsData) {
                saveToHistory(
                  activeCandidateData.candidateName,
                  activeCandidateData.sheetsData,
                  activeCandidateData.planosScore,
                  activeCandidateData.pdfFiles
                );
              }
            }
          };
          reader.readAsDataURL(file);
        });
        pdfFileInput.value = '';
      });
    }

    // Add Candidate PDF Button & Input Listener (in Candidate Dashboard View)
    if (btnAddCandidatePdf && addCandidatePdfInput) {
      btnAddCandidatePdf.addEventListener('click', () => {
        addCandidatePdfInput.click();
      });

      addCandidatePdfInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        let loadedCount = 0;
        files.forEach(file => {
          if (!file.name.toLowerCase().endsWith('.pdf')) {
            loadedCount++;
            return;
          }
          const reader = new FileReader();
          reader.onload = (evt) => {
            if (!activeCandidateData.pdfFiles) activeCandidateData.pdfFiles = [];
            activeCandidateData.pdfFiles.push({
              name: file.name,
              size: file.size,
              dataUrl: evt.target.result
            });
            loadedCount++;
            if (loadedCount === files.length) {
              renderAttachedPdfList();
              renderPlanosDashboardGrid();
              if (activeCandidateData.candidateName && activeCandidateData.sheetsData) {
                saveToHistory(
                  activeCandidateData.candidateName,
                  activeCandidateData.sheetsData,
                  activeCandidateData.planosScore,
                  activeCandidateData.pdfFiles
                );
                showSuccess(`Se ha(n) agregado ${files.length} plano(s) PDF al candidato "${activeCandidateData.candidateName}".`);
              }
            }
          };
          reader.readAsDataURL(file);
        });
        addCandidatePdfInput.value = '';
      });
    }

    // Process & Save Evaluation Button (Cargar Evaluación ONLY)
    if (btnProcessAndLoad) {
      btnProcessAndLoad.addEventListener('click', () => {
        hideError();
        hideSuccess();

        const missingReqs = [];
        let firstInvalidElement = null;

        // Requirement 1: Excel File
        const hasExcel = pendingWorkbookData || (activeCandidateData && activeCandidateData.sheetsData);
        if (!hasExcel) {
          missingReqs.push('Seleccionar el <strong>Archivo Excel (.xlsx)</strong> del candidato.');
          if (!firstInvalidElement) firstInvalidElement = dropzone;
        }

        // Requirement 2: Department
        const deptVal = departmentSelect ? departmentSelect.value : '';
        if (!deptVal) {
          missingReqs.push('Seleccionar el <strong>Departamento del candidato</strong> (Promociones o Ejecutivo).');
          if (departmentSelect) {
            departmentSelect.style.borderColor = '#ef4444';
            if (!firstInvalidElement) firstInvalidElement = departmentSelect;
          }
        } else {
          if (departmentSelect) departmentSelect.style.borderColor = '';
        }

        // Requirement 3: Planos Score
        const rawPlanosVal = planosScoreInput ? planosScoreInput.value.trim() : '';
        const parsedPlanos = parseInt(rawPlanosVal, 10);
        const hasValidPlanos = rawPlanosVal !== '' && !isNaN(parsedPlanos) && parsedPlanos >= 0 && parsedPlanos <= 100;
        if (!hasValidPlanos) {
          missingReqs.push('Ingresar un valor válido para la <strong>Calificación de Planos</strong> (entre 0 y 100%).');
          if (planosScoreInput) {
            planosScoreInput.style.borderColor = '#ef4444';
            if (!firstInvalidElement) firstInvalidElement = planosScoreInput;
          }
        } else {
          if (planosScoreInput) planosScoreInput.style.borderColor = '';
        }

        // If any requirement is missing, halt execution and display error list
        if (missingReqs.length > 0) {
          let htmlMsg = `<div style="font-weight:700; margin-bottom:0.4rem; color: #ef4444;">Para avanzar y cargar la evaluación, debes cumplir con los siguientes requisitos:</div><ul style="margin:0; padding-left:1.25rem; display:flex; flex-direction:column; gap:0.25rem;">`;
          missingReqs.forEach(req => {
            htmlMsg += `<li>${req}</li>`;
          });
          htmlMsg += `</ul>`;

          showError(htmlMsg);

          if (firstInvalidElement) {
            firstInvalidElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          return;
        }

        // All 3 requirements met! Proceed to save evaluation...
        const candidateNameToUse = pendingWorkbookData ? pendingWorkbookData.candidateName : activeCandidateData.candidateName;
        const sheetsDataToUse = pendingWorkbookData ? pendingWorkbookData.sheetsData : activeCandidateData.sheetsData;
        const scoreToUse = Math.max(0, Math.min(100, parsedPlanos));

        const pdfFilesToSave = (activeCandidateData.pdfFiles || []).map(f => ({
          name: f.name,
          size: f.size,
          dataUrl: f.dataUrl
        }));

        activeCandidateData.department = deptVal;
        activeCandidateData.candidateName = candidateNameToUse;
        activeCandidateData.sheetsData = sheetsDataToUse;
        activeCandidateData.planosScore = scoreToUse;

        // Save candidate evaluation to LocalStorage History
        saveToHistory(
          candidateNameToUse,
          sheetsDataToUse,
          scoreToUse,
          pdfFilesToSave,
          deptVal
        );

        // Show success alert message
        showSuccess(`La evaluación de "${candidateNameToUse}" (${deptVal}) ha sido registrada correctamente en el Historial.`);

        // Completely reset the upload form so the user can immediately upload another candidate
        resetUploadForm();
      });
    }


    if (btnChangeExcel) {
      btnChangeExcel.addEventListener('click', () => {
        resetUploadForm();
      });
    }

    // PDF Preview Modal Close Handlers
    if (closePdfModalBtn) {
      closePdfModalBtn.addEventListener('click', closePdfModal);
    }
    if (closePdfModalFooterBtn) {
      closePdfModalFooterBtn.addEventListener('click', closePdfModal);
    }
    if (pdfModal) {
      pdfModal.addEventListener('click', (e) => {
        if (e.target === pdfModal) closePdfModal();
      });
    }

    // Export History to Excel & PDF
    if (exportHistoryExcelBtn) {
      exportHistoryExcelBtn.addEventListener('click', exportHistoryToExcel);
    }
    if (exportHistoryPdfBtn) {
      exportHistoryPdfBtn.addEventListener('click', exportHistoryToPdf);
    }

    // Clear History
    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que deseas borrar todo el historial de evaluaciones?')) {
          localStorage.removeItem(STORAGE_KEY);

          updateHistoryUI();
          updateCompareDropdowns();
        }
      });
    }

    // Compare Selectors
    if (compareCandA && compareCandB) {
      compareCandA.addEventListener('change', runComparison);
      compareCandB.addEventListener('change', runComparison);
    }
  }

  /* ==========================================================================
     Excel File Parsing & Processing
     ========================================================================== */
  function handleFileSelect(files) {
    if (!files || files.length === 0) return;
    const file = files[0];
    hideError();

    if (!file.name.toLowerCase().endsWith('.xlsx')) {
      showError('Por favor selecciona un archivo con extensión válida .xlsx');
      return;
    }

    // Extract Candidate Name from filename (omit "HMO_CALIFICACION EXAM_" prefix)
    const candidateName = cleanCandidateName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        processWorkbook(workbook, candidateName);
      } catch (err) {
        showError('No se pudo procesar el archivo Excel. Asegúrate de que no esté dañado o encriptado.');
        console.error('Error reading workbook:', err);
      }
    };
    reader.readAsArrayBuffer(file);

    fileInput.value = '';
    fileInputHeader.value = '';
  }

  function processWorkbook(workbook, candidateName) {
    const sheetNames = workbook.SheetNames;
    
    const findSheetName = (keywords) => {
      return sheetNames.find(s => {
        const u = s.toUpperCase();
        return keywords.every(kw => u.includes(kw));
      }) || sheetNames.find(s => {
        const u = s.toUpperCase();
        return keywords.some(kw => u.includes(kw));
      });
    };

    const targetSheets = [
      { key: 'Resumen', sheetName: findSheetName(['RESUMEN']) },
      { key: 'Desglose modelado', sheetName: findSheetName(['MODELADO']) },
      { key: 'Desglose calidad', sheetName: findSheetName(['CONOCIMIENTO']) || findSheetName(['CALIDAD']) },
      { key: 'Desglose limpieza', sheetName: findSheetName(['SALUD']) || findSheetName(['LIMPIEZA']) }
    ];

    for (const req of targetSheets) {
      if (!req.sheetName || !workbook.Sheets[req.sheetName]) {
        showError(`El archivo subido no contiene la hoja requerida: "${req.key}".`);
        return;
      }
    }

    const sheetsData = {};

    // VALORES sheet: column B holds max points per concept (0-indexed start rows)
    const valoresSheetName = findSheetName(['VALORES']) || findSheetName(['VALOR']);
    const valoresRows = valoresSheetName
      ? XLSX.utils.sheet_to_json(workbook.Sheets[valoresSheetName], { header: 1, defval: '' })
      : [];
    const valoresStartRow = {
      'Desglose modelado': 2,   // fila 3
      'Desglose calidad': 22,   // fila 23
      'Desglose limpieza': 36   // fila 37
    };
    const fmtNum = (n) => Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, '');

    for (const req of targetSheets) {
      const worksheet = workbook.Sheets[req.sheetName];
      const jsonRows = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });

      if (!jsonRows || jsonRows.length === 0) {
        showError(`La hoja "${req.sheetName}" está vacía.`);
        return;
      }

      const headers = jsonRows[0].map(h => String(h).trim());
      const conceptColIdx = 0;

      let puntosColIdx = headers.findIndex(h => h.toUpperCase().includes('PUNTOS'));

      let pctColIdx = headers.findIndex(h => h.toUpperCase().includes('% PORCENTAJE') || h.toUpperCase() === '% PORCENTAJE');
      if (pctColIdx === -1) {
        pctColIdx = headers.findIndex(h => h.includes('%') || h.toUpperCase().includes('PORCENTAJE'));
      }

      if (pctColIdx === -1) {
        showError(`La hoja "${req.sheetName}" no contiene la columna requerida "% PORCENTAJE".`);
        return;
      }

      const isBreakdownSheet = req.key !== 'Resumen';

      const dataRows = [];
      for (let i = 1; i < jsonRows.length; i++) {
        const row = jsonRows[i];
        if (!row || row.length === 0) continue;
        
        const concept = row[conceptColIdx] !== undefined ? String(row[conceptColIdx]).trim() : '';
        const pctRaw = row[pctColIdx];
        const puntosRaw = puntosColIdx !== -1 ? row[puntosColIdx] : undefined;

        if (concept === '' && (pctRaw === undefined || pctRaw === '')) continue;

        let pctFormatted = formatPercentage(pctRaw);

        // For breakdown sheets, check PUNTOS column (0 points earned = 0% score)
        if (isBreakdownSheet && puntosRaw !== undefined && puntosRaw !== null && puntosRaw !== '') {
          const ptsNum = parseFloat(String(puntosRaw).trim());
          if (!isNaN(ptsNum)) {
            if (ptsNum === 0) {
              pctFormatted = '0%';
            } else if (ptsNum > 0) {
              pctFormatted = '100%';
            }
          }
        }

        const entry = { concept: concept, pctFormatted: pctFormatted };

        if (isBreakdownSheet && valoresStartRow[req.key] !== undefined) {
          const vRow = valoresRows[valoresStartRow[req.key] + dataRows.length];
          const maxNum = vRow ? parseFloat(String(vRow[1]).trim()) : NaN;
          const ptsNum = parseFloat(String(puntosRaw ?? '').trim());
          if (!isNaN(maxNum)) {
            const earned = isNaN(ptsNum) ? 0 : ptsNum;
            entry.scoreText = `${fmtNum(earned)}/${fmtNum(maxNum)}`;
            entry.scorePct = maxNum > 0 ? Math.max(0, Math.min(100, (earned / maxNum) * 100)) : 0;
          }
        }

        dataRows.push(entry);
      }

      sheetsData[req.key] = dataRows;
    }

    hideSuccess();
    hideError();

    // Clear PDFs for new candidate Excel selection
    activeCandidateData.pdfFiles = [];
    if (attachedPdfList) attachedPdfList.innerHTML = '';

    // Set pending workbook data and show status badge in uploadSection
    pendingWorkbookData = { candidateName, sheetsData };

    if (selectedCandidateName) selectedCandidateName.textContent = candidateName;
    if (selectedExcelStatus) selectedExcelStatus.style.display = 'flex';
  }

  function formatPercentage(rawVal) {
    if (rawVal === undefined || rawVal === null || rawVal === '') {
      return 'Sin dato';
    }

    let val = rawVal;
    if (typeof val === 'string') {
      val = val.trim();
      if (val === '' || val.toLowerCase() === 'sin dato') return 'Sin dato';
      if (val.endsWith('%')) {
        val = val.slice(0, -1).trim();
      }
    }

    const num = Number(val);
    if (isNaN(num)) {
      return 'Sin dato';
    }

    let pct = num;
    if (num > 0 && num <= 1) {
      pct = num * 100;
    }

    const numFormatted = Number.isInteger(pct) ? pct.toString() : pct.toFixed(1).replace(/\.0$/, '');
    return `${numFormatted}%`;
  }

  /* ==========================================================================
     Render Home Evaluation Dashboard
     ========================================================================== */
  function renderEvaluation(candidateName, sheetsData, planosScore = 100, pdfFiles = [], department = '') {
    const cleanedName = cleanCandidateName(candidateName);
    candidateNameEl.textContent = cleanedName;

    const deptToUse = department || activeCandidateData.department || '';

    activeCandidateData = {
      candidateName: cleanedName,
      department: deptToUse,
      sheetsData: sheetsData,
      planosScore: planosScore,
      pdfFiles: pdfFiles || []
    };

    if (candidateDeptBadge) {
      if (deptToUse) {
        candidateDeptBadge.textContent = deptToUse;
        candidateDeptBadge.className = `badge-dept badge-dept-${deptToUse.toLowerCase()}`;
        candidateDeptBadge.style.display = 'inline-block';
      } else {
        candidateDeptBadge.style.display = 'none';
      }
    }


    const resumenRows = sheetsData['Resumen'] || [];
    let pctModeladoVal = 'Sin dato';
    let pctCalidadVal = 'Sin dato';
    let pctSaludVal = 'Sin dato';

    resumenRows.forEach(item => {
      const nameUpper = item.concept.toUpperCase();
      if (nameUpper.includes('MODELADO')) {
        pctModeladoVal = item.pctFormatted;
      } else if (nameUpper.includes('CONOCIMIENTO') || nameUpper.includes('CALIDAD')) {
        pctCalidadVal = item.pctFormatted;
      } else if (nameUpper.includes('SALUD') || nameUpper.includes('LIMPIEZA')) {
        pctSaludVal = item.pctFormatted;
      }
    });

    updateBadge(valModelado, pctModeladoVal);
    updateBadge(valCalidad, pctCalidadVal);
    updateBadge(valSalud, pctSaludVal);

    // Calculate General Average across 4 concepts (Modelado, Conocimiento, Salud, Planos)
    const parsePctVal = (val) => {
      if (val === null || val === undefined || val === 'Sin dato') return null;
      if (typeof val === 'number') return val;
      const n = parseFloat(String(val).replace('%', '').trim());
      return isNaN(n) ? null : n;
    };
    const pMod = parsePctVal(pctModeladoVal);
    const pCal = parsePctVal(pctCalidadVal);
    const pSal = parsePctVal(pctSaludVal);
    const pPla = parsePctVal(planosScore);
    const validScores = [pMod, pCal, pSal, pPla].filter(v => v !== null);
    const avgScore = validScores.length > 0 ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length) : 0;
    const avgScoreStr = `${avgScore}%`;

    const elRingGen = document.getElementById('ringGeneral');
    const elTextGen = document.getElementById('chartTextGeneral');
    updateGaugeChart(elRingGen, elTextGen, avgScoreStr);

    updateGaugeChart(document.getElementById('ringModelado'), document.getElementById('chartTextModelado'), pctModeladoVal);
    updateGaugeChart(document.getElementById('ringCalidad'), document.getElementById('chartTextCalidad'), pctCalidadVal);
    updateGaugeChart(document.getElementById('ringSalud'), document.getElementById('chartTextSalud'), pctSaludVal);
    updateGaugeChart(document.getElementById('ringPlanos'), document.getElementById('chartTextPlanos'), `${planosScore}%`);

    renderDetailList(listModelado, countModelado, getSheetData(sheetsData, ['MODELADO']));
    renderDetailList(listCalidad, countCalidad, getSheetData(sheetsData, ['CONOCIMIENTO', 'CALIDAD']));
    renderDetailList(listSalud, countSalud, getSheetData(sheetsData, ['SALUD', 'LIMPIEZA']));

    renderPlanosDashboardGrid();

    uploadSection.style.display = 'none';
    candidateBanner.style.display = 'block';
    if (activeCandidateControls) activeCandidateControls.style.display = 'block';
    reuploadHeaderBtn.style.display = 'block';
    dashboardView.style.display = 'flex';
  }

  function updateGaugeChart(ringEl, textEl, valueStr, colorOverride) {
    if (!ringEl || !textEl) return;
    const circumference = 339.292;

    if (colorOverride) {
      ringEl.style.stroke = colorOverride;
    }

    if (!valueStr || valueStr === 'Sin dato') {
      ringEl.style.strokeDashoffset = circumference;
      textEl.textContent = 'N/D';
      textEl.style.fontSize = '20px';
      return;
    }

    const num = parseFloat(valueStr.replace('%', ''));
    if (isNaN(num)) {
      ringEl.style.strokeDashoffset = circumference;
      textEl.textContent = 'N/D';
      textEl.style.fontSize = '20px';
      return;
    }

    const clampedPct = Math.max(0, Math.min(100, num));
    const offset = circumference - (circumference * (clampedPct / 100));

    ringEl.style.strokeDashoffset = offset;
    textEl.textContent = `${valueStr}`;
    textEl.style.fontSize = '22px';
  }

  function updateBadge(element, value) {
    if (!element) return;
    element.textContent = value;
    if (value === 'Sin dato') {
      element.classList.add('badge-no-data');
    } else {
      element.classList.remove('badge-no-data');
    }
  }

  function renderDetailList(containerEl, countEl, items) {
    containerEl.innerHTML = '';
    const safeItems = items || [];
    countEl.textContent = `${safeItems.length} concept${safeItems.length === 1 ? 'o' : 'os'}`;

    if (safeItems.length === 0) {
      containerEl.innerHTML = '<div class="detail-item"><span class="detail-concept-name">Sin datos disponibles</span></div>';
      return;
    }

    safeItems.forEach(item => {
      const hasScore = item.scoreText !== undefined;
      const numericPct = hasScore ? item.scorePct : (parseFloat(item.pctFormatted) || 0);
      const isZero = numericPct === 0;
      const displayText = hasScore ? item.scoreText : item.pctFormatted;

      const itemEl = document.createElement('div');
      itemEl.className = 'detail-item';
      itemEl.innerHTML = `
        <div class="detail-item-header">
          <span class="detail-concept-name">${escapeHtml(item.concept)}</span>
          <span class="detail-concept-pct ${isZero ? 'pct-zero' : ''}">${escapeHtml(displayText)}</span>
        </div>
        <div class="detail-progress-track">
          <div class="detail-progress-fill ${isZero ? 'fill-zero' : ''}" style="width: ${numericPct}%;"></div>
        </div>
      `;
      containerEl.appendChild(itemEl);
    });
  }

  /* ==========================================================================
     History Persistence & UI
     ========================================================================== */
  /* ==========================================================================
     Year Filtering & History Storage Helpers
     ========================================================================== */
  function getItemYear(item) {
    if (item.dateSaved) {
      const yr = new Date(item.dateSaved).getFullYear();
      if (!isNaN(yr)) return String(yr);
    }
    if (item.dateFormatted) {
      const match = item.dateFormatted.match(/20\d\d/);
      if (match) return match[0];
    }
    return String(new Date().getFullYear());
  }

  function getRawHistoryFromStorage() {
    if (window.sessionHistoryCache && Array.isArray(window.sessionHistoryCache) && window.sessionHistoryCache.length > 0) {
      return window.sessionHistoryCache;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      const cleaned = parsed.map(item => ({
        ...item,
        candidateName: cleanCandidateName(item.candidateName)
      }));
      window.sessionHistoryCache = cleaned;
      return cleaned;
    } catch (e) {
      console.error('Error loading history:', e);
      return [];
    }
  }

  function getAvailableYears() {
    const rawHistory = getRawHistoryFromStorage();
    const currentYr = String(new Date().getFullYear());
    const yearSet = new Set([currentYr]);
    rawHistory.forEach(item => {
      yearSet.add(getItemYear(item));
    });
    return Array.from(yearSet).sort((a, b) => b - a);
  }

  function getActiveYears() {
    const allYears = getAvailableYears();
    try {
      const raw = localStorage.getItem('exdis_active_years');
      if (raw) {
        const saved = JSON.parse(raw);
        if (Array.isArray(saved) && saved.length > 0) {
          return saved;
        }
      }
    } catch (e) {}
    return allYears;
  }

  function setActiveYears(yearsArray) {
    try {
      localStorage.setItem('exdis_active_years', JSON.stringify(yearsArray));
    } catch (e) {}
    updateHistoryUI();
    updateCompareDropdowns();
  }

  function getHistory() {
    const rawHistory = getRawHistoryFromStorage();
    const activeYears = getActiveYears();
    return rawHistory.filter(item => {
      const itemYear = getItemYear(item);
      return activeYears.includes(itemYear);
    });
  }

  function renderYearToggles() {
    if (!yearsToggleContainer) return;
    yearsToggleContainer.innerHTML = '';
    const availableYears = getAvailableYears();
    const activeYears = getActiveYears();

    availableYears.forEach(year => {
      const isActive = activeYears.includes(year);
      const row = document.createElement('div');
      row.className = 'year-toggle-item';
      row.innerHTML = `
        <div>
          <span>Año ${year}</span>
          <span class="${isActive ? 'year-badge-active' : 'year-badge-inactive'}">${isActive ? 'Activo' : 'Inactivo'}</span>
        </div>
        <label class="switch">
          <input type="checkbox" data-year="${year}" ${isActive ? 'checked' : ''}>
          <span class="slider round"></span>
        </label>
      `;

      const checkbox = row.querySelector('input');
      checkbox.addEventListener('change', (e) => {
        let currentActive = getActiveYears();
        if (e.target.checked) {
          if (!currentActive.includes(year)) currentActive.push(year);
        } else {
          currentActive = currentActive.filter(y => y !== year);
        }
        setActiveYears(currentActive);
        renderYearToggles();
      });

      yearsToggleContainer.appendChild(row);
    });
  }

  function saveToHistory(candidateName, sheetsData, planosScore = 100, pdfFiles = [], department = '') {
    const history = getRawHistoryFromStorage();
    const now = new Date();
    const dateFormatted = `${now.toLocaleDateString('es-ES')} ${now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`;
    const cleanedName = cleanCandidateName(candidateName);
    const deptToSave = department || activeCandidateData.department || '';

    // Parse summary scores
    const resumenRows = sheetsData['Resumen'] || [];
    let pctModeladoVal = 'Sin dato';
    let pctCalidadVal = 'Sin dato';
    let pctSaludVal = 'Sin dato';

    resumenRows.forEach(item => {
      const nameUpper = item.concept.toUpperCase();
      if (nameUpper.includes('MODELADO')) pctModeladoVal = item.pctFormatted;
      else if (nameUpper.includes('CONOCIMIENTO') || nameUpper.includes('CALIDAD')) pctCalidadVal = item.pctFormatted;
      else if (nameUpper.includes('SALUD') || nameUpper.includes('LIMPIEZA')) pctSaludVal = item.pctFormatted;
    });

    const parsePctVal = (v) => {
      if (v === null || v === undefined || v === 'Sin dato') return null;
      if (typeof v === 'number') return v;
      const n = parseFloat(String(v).replace('%', '').trim());
      return isNaN(n) ? null : n;
    };
    const pMod = parsePctVal(pctModeladoVal);
    const pCal = parsePctVal(pctCalidadVal);
    const pSal = parsePctVal(pctSaludVal);
    const pPla = parsePctVal(planosScore);
    const validScores = [pMod, pCal, pSal, pPla].filter(v => v !== null);
    const avgGeneral = validScores.length > 0 ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length) : 0;

    const newItem = {
      id: 'eval_' + Date.now(),
      candidateName: cleanedName,
      department: deptToSave,
      dateSaved: now.toISOString(),
      dateFormatted: dateFormatted,
      summary: {
        general: `${avgGeneral}%`,
        modelado: pctModeladoVal,
        conocimiento: pctCalidadVal,
        calidad: pctCalidadVal,
        salud: pctSaludVal,
        planos: `${planosScore}%`
      },
      planosScore: planosScore,
      pdfFiles: pdfFiles || [],
      sheetsData: sheetsData
    };


    // Remove existing entry with same candidateName if present (update pattern)
    const filteredHistory = history.filter(h => cleanCandidateName(h.candidateName).toLowerCase() !== cleanedName.toLowerCase());
    filteredHistory.unshift(newItem); // put at top

    window.sessionHistoryCache = filteredHistory;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredHistory));
    } catch (e) {
      console.warn('LocalStorage quota exceeded storing heavy PDFs. Saving history without heavy base64 data:', e);
      const lightweightHistory = filteredHistory.map(item => ({
        ...item,
        pdfFiles: (item.pdfFiles || []).map(f => ({
          name: f.name,
          size: f.size
        }))
      }));
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lightweightHistory));
      } catch (err2) {
        console.error('Critical storage error saving to LocalStorage:', err2);
      }
    }

    updateHistoryUI();
    updateCompareDropdowns();
  }

  function deleteHistoryItem(id) {
    const history = getRawHistoryFromStorage();
    const updated = history.filter(h => h.id !== id);
    window.sessionHistoryCache = updated;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Error updating localStorage:', e);
    }
    updateHistoryUI();
    updateCompareDropdowns();
  }

  function updateHistoryUI() {
    const history = getHistory();
    historyBadge.textContent = history.length;

    if (history.length === 0) {
      historyGrid.style.display = 'none';
      historyEmpty.style.display = 'flex';
      return;
    }

    historyEmpty.style.display = 'none';
    historyGrid.style.display = 'grid';

    const filterText = (historySearchInput ? historySearchInput.value : '').toLowerCase().trim();
    const selectedDept = (historyDeptFilter ? historyDeptFilter.value : 'ALL');
    const conceptKey = (historyConceptSelect ? historyConceptSelect.value : 'date');
    const orderDir = (historyOrderSelect ? historyOrderSelect.value : 'desc');

    // 1. Filter History Items
    let filtered = history.filter(item => {
      const matchesName = item.candidateName.toLowerCase().includes(filterText);
      const matchesDept = (selectedDept === 'ALL') || (item.department === selectedDept);
      return matchesName && matchesDept;
    });

    // Helper to extract numeric score for sorting
    const getScoreNum = (item, cat) => {
      const parsePct = (val) => {
        if (val === null || val === undefined || val === 'Sin dato') return null;
        if (typeof val === 'number') return val;
        const n = parseFloat(String(val).replace('%', '').trim());
        return isNaN(n) ? null : n;
      };
      if (cat === 'gen') {
        if (item.summary && item.summary.general !== undefined) {
          const p = parsePct(item.summary.general);
          if (p !== null) return p;
        }
        const pMod = parsePct(item.summary ? item.summary.modelado : null);
        const pCal = parsePct(item.summary ? (item.summary.conocimiento || item.summary.calidad) : null);
        const pSal = parsePct(item.summary ? item.summary.salud : null);
        const pPla = parsePct(item.summary ? item.summary.planos : item.planosScore);
        const valid = [pMod, pCal, pSal, pPla].filter(v => v !== null);
        return valid.length > 0 ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length) : -1;
      }
      if (cat === 'mod') return parsePct(item.summary ? item.summary.modelado : null) ?? -1;
      if (cat === 'cal') return parsePct(item.summary ? (item.summary.conocimiento || item.summary.calidad) : null) ?? -1;
      if (cat === 'sal') return parsePct(item.summary ? item.summary.salud : null) ?? -1;
      if (cat === 'pla') return parsePct(item.summary ? item.summary.planos : item.planosScore) ?? -1;
      return -1;
    };

    // 2. Sort History Items
    filtered.sort((a, b) => {
      let result = 0;
      if (conceptKey === 'date') {
        const timeA = new Date(a.dateSaved || a.id || 0).getTime();
        const timeB = new Date(b.dateSaved || b.id || 0).getTime();
        result = timeB - timeA;
      } else {
        let cat = 'gen';
        if (conceptKey === 'modelado') cat = 'mod';
        else if (conceptKey === 'conocimiento') cat = 'cal';
        else if (conceptKey === 'salud') cat = 'sal';
        else if (conceptKey === 'planos') cat = 'pla';

        const valA = getScoreNum(a, cat);
        const valB = getScoreNum(b, cat);
        result = valB - valA;
      }

      return orderDir === 'desc' ? result : -result;
    });


    historyGrid.innerHTML = '';

    if (filtered.length === 0) {
      historyGrid.innerHTML = '<div class="empty-state card" style="grid-column: 1 / -1;"><p>No se encontraron candidatos que coincidan con los filtros seleccionados.</p></div>';
      return;
    }

    filtered.forEach(item => {
      const parsePct = (val) => {
        if (val === null || val === undefined || val === 'Sin dato') return null;
        if (typeof val === 'number') return val;
        const n = parseFloat(String(val).replace('%', '').trim());
        return isNaN(n) ? null : n;
      };

      const modeladoVal = (item.summary && item.summary.modelado) || 'Sin dato';
      const conocimientoVal = (item.summary && (item.summary.conocimiento || item.summary.calidad)) || 'Sin dato';
      const saludVal = (item.summary && item.summary.salud) || 'Sin dato';
      const planosVal = (item.summary && item.summary.planos) || (item.planosScore !== undefined ? `${item.planosScore}%` : '100%');

      let generalVal = item.summary ? item.summary.general : null;
      if (!generalVal) {
        const pMod = parsePct(modeladoVal);
        const pCal = parsePct(conocimientoVal);
        const pSal = parsePct(saludVal);
        const pPla = parsePct(planosVal);
        const validScores = [pMod, pCal, pSal, pPla].filter(v => v !== null);
        const avgGeneral = validScores.length > 0 ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length) : 0;
        generalVal = `${avgGeneral}%`;
      }

      const deptBadgeHtml = item.department ? `<span class="badge-dept badge-dept-${escapeHtml(item.department.toLowerCase())}">${escapeHtml(item.department)}</span>` : '';

      const card = document.createElement('div');
      card.className = 'history-card';
      card.innerHTML = `
        <div class="history-card-header">
          <div>
            <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.2rem;">
              <h4 class="history-candidate-name">${escapeHtml(item.candidateName)}</h4>
              ${deptBadgeHtml}
            </div>
            <span class="history-date">Cargado: ${escapeHtml(item.dateFormatted)}</span>
          </div>
          <div class="history-general-badge" title="Calificación General">
            <span class="badge-label">CALIF. GENERAL</span>
            <span class="badge-val">${escapeHtml(generalVal)}</span>
          </div>
        </div>
        <div class="history-metrics-row">
          <div>
            <div class="metric-pill-label">Modelado</div>
            <div class="metric-pill-val">${escapeHtml(modeladoVal)}</div>
          </div>
          <div>
            <div class="metric-pill-label">Conocimiento</div>
            <div class="metric-pill-val">${escapeHtml(conocimientoVal)}</div>
          </div>
          <div>
            <div class="metric-pill-label">Salud</div>
            <div class="metric-pill-val">${escapeHtml(saludVal)}</div>
          </div>
          <div>
            <div class="metric-pill-label">Planos</div>
            <div class="metric-pill-val">${escapeHtml(planosVal)}</div>
          </div>
        </div>

        <div class="history-card-actions">
          <button class="btn btn-secondary btn-sm btn-view-hist" data-id="${item.id}" style="flex:1;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            Ver
          </button>
          <button class="btn btn-primary btn-sm btn-comp-hist" data-id="${item.id}" style="flex:1;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 20V10"></path>
              <path d="M12 20V4"></path>
              <path d="M6 20v-6"></path>
            </svg>
            Comparar
          </button>
          <button class="btn btn-secondary btn-sm btn-danger btn-del-hist" data-id="${item.id}" title="Eliminar registro">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      `;

      // Event Listeners for Card Actions
      card.querySelector('.btn-view-hist').addEventListener('click', () => {
        switchView('home');
        renderEvaluation(
          item.candidateName,
          item.sheetsData,
          item.planosScore !== undefined ? item.planosScore : 100,
          item.pdfFiles || [],
          item.department || ''
        );
      });


      card.querySelector('.btn-comp-hist').addEventListener('click', () => {
        switchView('compare');
        updateCompareDropdowns();
        compareCandA.value = item.id;
        runComparison();
      });

      card.querySelector('.btn-del-hist').addEventListener('click', () => {
        if (confirm(`¿Eliminar a "${item.candidateName}" del historial?`)) {
          deleteHistoryItem(item.id);
        }
      });

      historyGrid.appendChild(card);
    });
  }

  /* ==========================================================================
     Export History Functions (Excel & PDF)
     ========================================================================== */
  function exportHistoryToExcel() {
    const history = getHistory();
    if (!history || history.length === 0) {
      showError('No hay registros en el historial para exportar.');
      return;
    }

    const filterText = (historySearchInput ? historySearchInput.value : '').toLowerCase().trim();
    const selectedDept = (historyDeptFilter ? historyDeptFilter.value : 'ALL');

    let itemsToExport = history.filter(item => {
      const matchesName = item.candidateName.toLowerCase().includes(filterText);
      const matchesDept = (selectedDept === 'ALL') || (item.department === selectedDept);
      return matchesName && matchesDept;
    });

    if (itemsToExport.length === 0) itemsToExport = history;

    const dataRows = itemsToExport.map(item => {
      const modeladoVal = (item.summary && item.summary.modelado) || 'Sin dato';
      const conocimientoVal = (item.summary && (item.summary.conocimiento || item.summary.calidad)) || 'Sin dato';
      const saludVal = (item.summary && item.summary.salud) || 'Sin dato';
      const planosVal = (item.summary && item.summary.planos) || (item.planosScore !== undefined ? `${item.planosScore}%` : '100%');

      let generalVal = item.summary ? item.summary.general : null;
      if (!generalVal) {
        const getNum = (v) => {
          const n = parseFloat(String(v).replace('%', '').trim());
          return isNaN(n) ? null : n;
        };
        const pMod = getNum(modeladoVal);
        const pCal = getNum(conocimientoVal);
        const pSal = getNum(saludVal);
        const pPla = getNum(planosVal);
        const validScores = [pMod, pCal, pSal, pPla].filter(v => v !== null);
        const avgGeneral = validScores.length > 0 ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length) : 0;
        generalVal = `${avgGeneral}%`;
      }

      return {
        'Candidato': item.candidateName,
        'Departamento': item.department || 'Sin especificar',
        'Fecha de Carga': item.dateFormatted,
        'Calificación General': generalVal,
        'Modelado': modeladoVal,
        'Conocimiento': conocimientoVal,
        'Salud del Modelo': saludVal,
        'Planos': planosVal,
        'Planos Adjuntos (PDF)': (item.pdfFiles || []).map(f => f.name).join(', ') || 'Ninguno'
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(dataRows);

    worksheet['!cols'] = [
      { wch: 25 }, // Candidato
      { wch: 18 }, // Departamento
      { wch: 20 }, // Fecha
      { wch: 20 }, // General
      { wch: 14 }, // Modelado
      { wch: 16 }, // Conocimiento
      { wch: 18 }, // Salud
      { wch: 14 }, // Planos
      { wch: 35 }  // Planos PDF
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Historial_Evaluaciones');

    const fileName = `Historial_Evaluaciones_BIM_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(workbook, fileName);
    showSuccess(`Se ha exportado el Historial a Excel (${dataRows.length} registros).`);
  }

  function exportHistoryToPdf() {
    const history = getHistory();
    if (!history || history.length === 0) {
      showError('No hay registros en el historial para exportar.');
      return;
    }

    const filterText = (historySearchInput ? historySearchInput.value : '').toLowerCase().trim();
    const selectedDept = (historyDeptFilter ? historyDeptFilter.value : 'ALL');

    let itemsToExport = history.filter(item => {
      const matchesName = item.candidateName.toLowerCase().includes(filterText);
      const matchesDept = (selectedDept === 'ALL') || (item.department === selectedDept);
      return matchesName && matchesDept;
    });

    if (itemsToExport.length === 0) itemsToExport = history;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showError('Por favor permite las ventanas emergentes (popups) para generar el PDF.');
      return;
    }

    const tableRowsHtml = itemsToExport.map((item, idx) => {
      const modeladoVal = (item.summary && item.summary.modelado) || 'Sin dato';
      const conocimientoVal = (item.summary && (item.summary.conocimiento || item.summary.calidad)) || 'Sin dato';
      const saludVal = (item.summary && item.summary.salud) || 'Sin dato';
      const planosVal = (item.summary && item.summary.planos) || (item.planosScore !== undefined ? `${item.planosScore}%` : '100%');

      let generalVal = item.summary ? item.summary.general : null;
      if (!generalVal) {
        const getNum = (v) => {
          const n = parseFloat(String(v).replace('%', '').trim());
          return isNaN(n) ? null : n;
        };
        const pMod = getNum(modeladoVal);
        const pCal = getNum(conocimientoVal);
        const pSal = getNum(saludVal);
        const pPla = getNum(planosVal);
        const validScores = [pMod, pCal, pSal, pPla].filter(v => v !== null);
        const avgGeneral = validScores.length > 0 ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length) : 0;
        generalVal = `${avgGeneral}%`;
      }

      return `
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: 600;">${idx + 1}</td>
          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: 700;">${escapeHtml(item.candidateName)}</td>
          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><span style="background: #f1f5f9; padding: 3px 8px; border-radius: 4px; font-weight: 600; font-size: 12px;">${escapeHtml(item.department || 'Sin dpto')}</span></td>
          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(item.dateFormatted)}</td>
          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: 800; color: #e65a28; text-align: center;">${escapeHtml(generalVal)}</td>
          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: center;">${escapeHtml(modeladoVal)}</td>
          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: center;">${escapeHtml(conocimientoVal)}</td>
          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: center;">${escapeHtml(saludVal)}</td>
          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: center;">${escapeHtml(planosVal)}</td>
        </tr>
      `;
    }).join('');

    const nowStr = new Date().toLocaleDateString('es-ES') + ' ' + new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <title>Reporte de Historial de Evaluaciones BIM</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; color: #1e293b; padding: 25px; margin: 0; }
          .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #e65a28; padding-bottom: 15px; margin-bottom: 20px; }
          .logo { font-size: 22px; font-weight: 800; color: #e65a28; }
          .subtitle { font-size: 13px; color: #64748b; margin-top: 4px; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 13px; }
          th { background-color: #f8fafc; border-bottom: 2px solid #cbd5e1; text-align: left; padding: 10px; font-weight: 700; color: #475569; }
          th.center { text-align: center; }
          .footer { margin-top: 30px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 15px; }
          @media print {
            @page { size: landscape; margin: 15mm; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="logo">BIM PORTAL — Reporte de Evaluaciones Revit</div>
            <div class="subtitle">Historial Oficial de Resultados de Candidatos | Generado: ${nowStr}</div>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Candidato</th>
              <th>Departamento</th>
              <th>Fecha Cargado</th>
              <th class="center">Calif. General</th>
              <th class="center">Modelado</th>
              <th class="center">Conocimiento</th>
              <th class="center">Salud</th>
              <th class="center">Planos</th>
            </tr>
          </thead>
          <tbody>
            ${tableRowsHtml}
          </tbody>
        </table>
        <div class="footer">
          Documento generado automáticamente desde el Visualizador e Historial Institucional de Evaluaciones Revit Dynamo.
        </div>
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 300);
          };
        </script>
      </body>
      </html>
    `);

    printWindow.document.close();
  }


  /* ==========================================================================
     Comparison Logic
     ========================================================================== */
  function updateCompareDropdowns() {
    const history = getHistory();
    const valA = compareCandA.value;
    const valB = compareCandB.value;

    compareCandA.innerHTML = '<option value="">-- Seleccionar Candidato A --</option>';
    compareCandB.innerHTML = '<option value="">-- Seleccionar Candidato B --</option>';

    history.forEach(item => {
      const optA = document.createElement('option');
      optA.value = item.id;
      optA.textContent = `${item.candidateName} (${item.dateFormatted})`;
      compareCandA.appendChild(optA);

      const optB = document.createElement('option');
      optB.value = item.id;
      optB.textContent = `${item.candidateName} (${item.dateFormatted})`;
      compareCandB.appendChild(optB);
    });

    if (valA) compareCandA.value = valA;
    if (valB) compareCandB.value = valB;

    runComparison();
  }

  function runComparison() {
    const idA = compareCandA.value;
    const idB = compareCandB.value;

    if (!idA || !idB || idA === idB) {
      compareResultsView.style.display = 'none';
      comparePlaceholder.style.display = 'flex';
      return;
    }

    const history = getHistory();
    const itemA = history.find(h => h.id === idA);
    const itemB = history.find(h => h.id === idB);

    if (!itemA || !itemB) {
      compareResultsView.style.display = 'none';
      comparePlaceholder.style.display = 'flex';
      return;
    }

    comparePlaceholder.style.display = 'none';
    compareResultsView.style.display = 'flex';

    const nameA = cleanCandidateName(itemA.candidateName);
    const nameB = cleanCandidateName(itemB.candidateName);

    // Update Symbology Banners (both Summary and Desglose)
    if (symbologySummaryNameA) symbologySummaryNameA.textContent = nameA;
    if (symbologySummaryNameB) symbologySummaryNameB.textContent = nameB;
    if (symbologyNameA) symbologyNameA.textContent = nameA;
    if (symbologyNameB) symbologyNameB.textContent = nameB;

    // Calculate Overall Average across 4 concepts (Modelado, Conocimiento, Salud, Planos)
    const parsePct = (val) => {
      const n = parseFloat((val || '').replace('%', ''));
      return isNaN(n) ? null : n;
    };

    const pModelA = parsePct(itemA.summary.modelado);
    const pCalA = parsePct(itemA.summary.calidad);
    const pSalA = parsePct(itemA.summary.salud);
    const pPlanosA = itemA.planosScore !== undefined ? itemA.planosScore : parsePct(itemA.summary.planos) ?? 100;
    const validA = [pModelA, pCalA, pSalA, pPlanosA].filter(v => v !== null);
    const avgA = validA.length > 0 ? Math.round(validA.reduce((a, b) => a + b, 0) / validA.length) : 0;
    const avgAStr = `${avgA}%`;

    const pModelB = parsePct(itemB.summary.modelado);
    const pCalB = parsePct(itemB.summary.calidad);
    const pSalB = parsePct(itemB.summary.salud);
    const pPlanosB = itemB.planosScore !== undefined ? itemB.planosScore : parsePct(itemB.summary.planos) ?? 100;
    const validB = [pModelB, pCalB, pSalB, pPlanosB].filter(v => v !== null);
    const avgB = validB.length > 0 ? Math.round(validB.reduce((a, b) => a + b, 0) / validB.length) : 0;
    const avgBStr = `${avgB}%`;

    const planosAStr = `${pPlanosA}%`;
    const planosBStr = `${pPlanosB}%`;

    // 1. Update Percentage Scores
    if (valCompGeneralA) valCompGeneralA.textContent = avgAStr;
    if (valCompGeneralB) valCompGeneralB.textContent = avgBStr;

    if (valCompModeladoA) valCompModeladoA.textContent = itemA.summary.modelado;
    if (valCompModeladoB) valCompModeladoB.textContent = itemB.summary.modelado;

    if (valCompCalidadA) valCompCalidadA.textContent = itemA.summary.calidad;
    if (valCompCalidadB) valCompCalidadB.textContent = itemB.summary.calidad;

    if (valCompSaludA) valCompSaludA.textContent = itemA.summary.salud;
    if (valCompSaludB) valCompSaludB.textContent = itemB.summary.salud;

    if (valCompPlanosA) valCompPlanosA.textContent = planosAStr;
    if (valCompPlanosB) valCompPlanosB.textContent = planosBStr;

    // 2. Update Vertical Bar Charts
    updateVerticalBarChart(barCompGeneralA, barCompGeneralB, avgAStr, avgBStr);
    updateVerticalBarChart(barCompModeladoA, barCompModeladoB, itemA.summary.modelado, itemB.summary.modelado);
    updateVerticalBarChart(barCompCalidadA, barCompCalidadB, itemA.summary.calidad, itemB.summary.calidad);
    updateVerticalBarChart(barCompSaludA, barCompSaludB, itemA.summary.salud, itemB.summary.salud);
    updateVerticalBarChart(barCompPlanosA, barCompPlanosB, planosAStr, planosBStr);

    // 3. Render Single Unified List Per Breakdown Sheet
    renderUnifiedCompareList(compareListModelado, getSheetData(itemA.sheetsData, ['MODELADO']), getSheetData(itemB.sheetsData, ['MODELADO']), nameA, nameB);
    renderUnifiedCompareList(compareListCalidad, getSheetData(itemA.sheetsData, ['CONOCIMIENTO', 'CALIDAD']), getSheetData(itemB.sheetsData, ['CONOCIMIENTO', 'CALIDAD']), nameA, nameB);
    renderUnifiedCompareList(compareListSalud, getSheetData(itemA.sheetsData, ['SALUD', 'LIMPIEZA']), getSheetData(itemB.sheetsData, ['SALUD', 'LIMPIEZA']), nameA, nameB);
  }

  function getSheetData(sheetsData, keywords) {
    if (!sheetsData) return [];
    for (const key of Object.keys(sheetsData)) {
      const u = key.toUpperCase();
      if (keywords.some(kw => u.includes(kw))) {
        return sheetsData[key];
      }
    }
    return [];
  }

  function updateVerticalBarChart(barA, barB, valAStr, valBStr) {
    const numA = parseFloat((valAStr || '').replace('%', ''));
    const numB = parseFloat((valBStr || '').replace('%', ''));

    if (barA) {
      const clampedA = isNaN(numA) ? 0 : Math.max(0, Math.min(100, numA));
      barA.style.height = `${clampedA}%`;
    }

    if (barB) {
      const clampedB = isNaN(numB) ? 0 : Math.max(0, Math.min(100, numB));
      barB.style.height = `${clampedB}%`;
    }
  }

  function renderUnifiedCompareList(containerEl, itemsA, itemsB, nameA, nameB) {
    containerEl.innerHTML = '';
    const safeA = itemsA || [];
    const safeB = itemsB || [];

    const map = new Map();

    safeA.forEach(item => {
      map.set(item.concept, { concept: item.concept, valA: item.pctFormatted, valB: 'Sin dato' });
    });

    safeB.forEach(item => {
      if (map.has(item.concept)) {
        map.get(item.concept).valB = item.pctFormatted;
      } else {
        map.set(item.concept, { concept: item.concept, valA: 'Sin dato', valB: item.pctFormatted });
      }
    });

    if (map.size === 0) {
      containerEl.innerHTML = '<div class="compare-unified-item"><span class="compare-item-title">Sin datos comparativos disponibles</span></div>';
      return;
    }

    map.forEach(row => {
      const numA = row.valA === 'Sin dato' ? 0 : (parseFloat(row.valA) || 0);
      const numB = row.valB === 'Sin dato' ? 0 : (parseFloat(row.valB) || 0);
      const isZeroA = numA === 0 || row.valA === 'Sin dato';
      const isZeroB = numB === 0 || row.valB === 'Sin dato';

      const itemEl = document.createElement('div');
      itemEl.className = 'compare-unified-item';
      itemEl.innerHTML = `
        <div class="compare-item-header">
          <span class="compare-item-title">${escapeHtml(row.concept)}</span>
        </div>
        <div class="compare-bar-inline-row">
          <span class="cand-dot dot-a" title="${escapeHtml(nameA)}"></span>
          <div class="detail-progress-track">
            <div class="detail-progress-fill fill-cand-a ${isZeroA ? 'fill-zero' : ''}" style="width: ${numA}%;"></div>
          </div>
          <span class="cand-pct pct-a ${isZeroA ? 'pct-zero' : ''}">${escapeHtml(row.valA)}</span>
        </div>
        <div class="compare-bar-inline-row">
          <span class="cand-dot dot-b" title="${escapeHtml(nameB)}"></span>
          <div class="detail-progress-track">
            <div class="detail-progress-fill fill-cand-b ${isZeroB ? 'fill-zero' : ''}" style="width: ${numB}%;"></div>
          </div>
          <span class="cand-pct pct-b ${isZeroB ? 'pct-zero' : ''}">${escapeHtml(row.valB)}</span>
        </div>
      `;
      containerEl.appendChild(itemEl);
    });
  }

  /* ==========================================================================
     Helper Functions
     ========================================================================== */
  function cleanCandidateName(name) {
    if (!name) return '';
    let str = String(name).trim();
    str = str.replace(/\.xlsx$/i, '');
    const prefix = 'HMO_CALIFICACION EXAM_';
    if (str.toUpperCase().startsWith(prefix.toUpperCase())) {
      str = str.substring(prefix.length).trim();
    }
    return str || name;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function showError(msg) {
    hideSuccess();
    if (errorMessage) errorMessage.innerHTML = msg;
    if (errorAlert) {
      errorAlert.style.display = 'flex';
      errorAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function hideError() {
    errorAlert.style.display = 'none';
  }

  function showSuccess(msg) {
    hideError();
    if (successMessage) successMessage.textContent = msg;
    if (successAlert) {
      successAlert.style.display = 'flex';
      successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function hideSuccess() {
    if (successAlert) successAlert.style.display = 'none';
  }

  function renderAttachedPdfList() {
    if (!attachedPdfList) return;
    attachedPdfList.innerHTML = '';
    const files = activeCandidateData.pdfFiles || [];
    if (files.length === 0) return;

    files.forEach((pdf, index) => {
      const chip = document.createElement('div');
      chip.className = 'pdf-chip';
      chip.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
        </svg>
        <span>${escapeHtml(pdf.name)}</span>
        <span class="pdf-chip-remove" data-index="${index}">&times;</span>
      `;
      chip.querySelector('.pdf-chip-remove').addEventListener('click', () => {
        activeCandidateData.pdfFiles.splice(index, 1);
        renderAttachedPdfList();
        renderPlanosDashboardGrid();
        if (activeCandidateData.candidateName && activeCandidateData.sheetsData) {
          saveToHistory(
            activeCandidateData.candidateName,
            activeCandidateData.sheetsData,
            activeCandidateData.planosScore,
            activeCandidateData.pdfFiles
          );
        }
      });
      attachedPdfList.appendChild(chip);
    });
  }

  function renderPlanosDashboardGrid() {
    if (!planosDisplayGrid) return;
    planosDisplayGrid.innerHTML = '';
    const files = activeCandidateData.pdfFiles || [];

    if (files.length === 0) {
      planosDisplayGrid.innerHTML = `
        <div class="empty-state card" style="grid-column: 1 / -1; padding: 2rem; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem;">
          <p style="margin: 0; color: var(--text-dim);">No se han adjuntado planos PDF para este candidato.</p>
          <button id="btnEmptyStateAddPdf" class="btn btn-outline-primary btn-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            <span>Agregar Planos (+)</span>
          </button>
        </div>
      `;
      const btnEmpty = document.getElementById('btnEmptyStateAddPdf');
      const inputEl = document.getElementById('addCandidatePdfInput');
      if (btnEmpty && inputEl) {
        btnEmpty.addEventListener('click', () => inputEl.click());
      }
      return;
    }

    files.forEach((pdf, index) => {
      const card = document.createElement('div');
      card.className = 'planos-pdf-card';
      card.innerHTML = `
        <div class="pdf-card-thumb" title="Ver PDF">
          <div class="pdf-thumb-loading">Cargando vista previa…</div>
        </div>
        <div class="pdf-card-header">
          <div class="pdf-card-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
            </svg>
          </div>
          <span class="pdf-card-title" title="${escapeHtml(pdf.name)}">${escapeHtml(pdf.name)}</span>
        </div>
        <div class="pdf-card-actions">
          <button class="btn btn-secondary btn-sm btn-view-pdf" style="flex:1;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            Ver PDF
          </button>
          <a href="${pdf.dataUrl}" download="${escapeHtml(pdf.name)}" class="btn btn-outline-primary btn-sm" title="Descargar PDF">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </a>
          <button class="btn btn-secondary btn-sm btn-danger btn-del-pdf" title="Eliminar plano">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      `;
      card.querySelector('.btn-view-pdf').addEventListener('click', () => {
        openPdfModal(pdf);
      });
      card.querySelector('.btn-del-pdf').addEventListener('click', () => {
        if (confirm(`¿Deseas eliminar el plano "${pdf.name}" de este candidato?`)) {
          activeCandidateData.pdfFiles.splice(index, 1);
          renderAttachedPdfList();
          renderPlanosDashboardGrid();
          if (activeCandidateData.candidateName && activeCandidateData.sheetsData) {
            saveToHistory(
              activeCandidateData.candidateName,
              activeCandidateData.sheetsData,
              activeCandidateData.planosScore,
              activeCandidateData.pdfFiles
            );
          }
        }
      });
      card.querySelector('.pdf-card-thumb').addEventListener('click', () => openPdfModal(pdf));
      renderPdfThumbnail(pdf, card.querySelector('.pdf-card-thumb'));
      planosDisplayGrid.appendChild(card);
    });
  }

  const pdfThumbCache = new Map();

  async function renderPdfThumbnail(pdf, container) {
    try {
      if (!window.pdfjsLib || !pdf.dataUrl) throw new Error('pdf.js no disponible');
      const key = pdf.name + '|' + pdf.dataUrl.length;
      let imgSrc = pdfThumbCache.get(key);
      if (!imgSrc) {
        if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        }
        const base64 = pdf.dataUrl.split(',')[1];
        const bin = atob(base64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const doc = await window.pdfjsLib.getDocument({ data: bytes }).promise;
        const page = await doc.getPage(1);
        const base = page.getViewport({ scale: 1 });
        const scale = 600 / Math.max(base.width, base.height);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        imgSrc = canvas.toDataURL('image/jpeg', 0.85);
        pdfThumbCache.set(key, imgSrc);
        doc.destroy();
      }
      container.innerHTML = `<img src="${imgSrc}" alt="Miniatura de ${escapeHtml(pdf.name)}">`;
    } catch (err) {
      console.warn('No se pudo generar miniatura:', err);
      container.innerHTML = '<div class="pdf-thumb-loading">Vista previa no disponible</div>';
    }
  }


  let currentPdfObjectUrl = null;

  function dataURLtoBlob(dataurl) {
    if (!dataurl) return null;
    if (dataurl instanceof Blob) return dataurl;
    try {
      const parts = dataurl.split(',');
      if (parts.length < 2) return null;
      const mimeMatch = parts[0].match(/:(.*?);/);
      const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
      const bstr = atob(parts[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      return new Blob([u8arr], { type: mime });
    } catch (err) {
      console.error('Error converting DataURL to Blob:', err);
      return null;
    }
  }

  function openPdfModal(pdf) {
    if (!pdfModal) return;
    if (pdfModalTitle) pdfModalTitle.textContent = `Plano: ${pdf.name}`;

    // Clean up previous blob URL
    if (currentPdfObjectUrl && currentPdfObjectUrl.startsWith('blob:')) {
      URL.revokeObjectURL(currentPdfObjectUrl);
      currentPdfObjectUrl = null;
    }

    const blob = dataURLtoBlob(pdf.dataUrl);
    if (blob) {
      currentPdfObjectUrl = URL.createObjectURL(blob);
    } else {
      currentPdfObjectUrl = pdf.dataUrl;
    }

    const modalBody = pdfModal.querySelector('.pdf-modal-body');
    if (modalBody) {
      modalBody.innerHTML = `
        <iframe src="${currentPdfObjectUrl}" class="pdf-modal-iframe" style="width:100%; height:100%; border:none;" title="${escapeHtml(pdf.name)}"></iframe>
      `;
    }

    if (downloadPdfModalBtn) {
      downloadPdfModalBtn.href = currentPdfObjectUrl;
      downloadPdfModalBtn.download = pdf.name;
    }

    pdfModal.style.display = 'flex';
  }

  function closePdfModal() {
    if (!pdfModal) return;
    pdfModal.style.display = 'none';
    const modalBody = pdfModal.querySelector('.pdf-modal-body');
    if (modalBody) {
      modalBody.innerHTML = '';
    }
    if (currentPdfObjectUrl && currentPdfObjectUrl.startsWith('blob:')) {
      URL.revokeObjectURL(currentPdfObjectUrl);
      currentPdfObjectUrl = null;
    }
  }
});
