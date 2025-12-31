import React, { useState, useEffect, useMemo } from "react";
import {
  Car,
  RefreshCw,
  LayoutDashboard,
  AlertCircle,
  TrendingUp,
  Link2,
  FileDown,
  FileUp,
  Copy,
  SlidersHorizontal,
  Fuel,
  Activity,
  Menu,
} from "lucide-react";
import { SidebarItem } from "./components/SidebarItem";
import { DashboardView } from "./components/DashboardView";
import { GenericModal } from "./components/GenericModal";
import { MappingForm } from "./components/MappingForm";
import { IDVManagementView } from "./components/IDVManagementView";
import {
  makesData,
  modelsData,
  typesData,
  variantsData,
  vehincleIdvs,
} from "./shared/constants";
import { GenericTable } from "./components/GenericTable";
import { SidebarContent } from "./components/SidebarContent";

const App = () => {
  // Navigation State
  const [currentView, setCurrentView] = useState("dashboard");

  // --- Filter & Search States ---
  const [globalSearch, setGlobalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [makeFilter, setMakeFilter] = useState("all");
  const [modelFilter, setModelFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [usageFilter, setUsageFilter] = useState("all");

  // Selection & Bulk States
  const [selectedIds, setSelectedIds] = useState([]);
  const [isSyncing, setIsSyncing] = useState(false);

  // Modal States
  const [showAddMakeModal, setShowAddMakeModal] = useState(false);
  const [showAddModelModal, setShowAddModelModal] = useState(false);
  const [showAddVariantModal, setShowAddVariantModal] = useState(false);
  const [showAddTypeModal, setShowAddTypeModal] = useState(false);
  const [showAddIDVModal, setShowAddIDVModal] = useState(false);
  const [showBulkActionModal, setShowBulkActionModal] = useState(false);

  // --- Master Data State ---
  const [makes, setMakes] = useState(makesData);
  const [models, setModels] = useState(modelsData);
  const [types, setTypes] = useState(typesData);
  const [variants, setVariants] = useState(variantsData);
  const [vehicleIdvs, setVehicleIdvs] = useState(vehincleIdvs);

  // --- Dashboard Analytics ---
  const stats = useMemo(() => {
    const allItems = [
      ...makes,
      ...models,
      ...variants,
      ...types,
      ...vehicleIdvs,
    ];
    return {
      totalRecords: allItems.length,
      pendingSync: allItems.filter((i) => i.syncStatus === "pending").length,
      inactive: allItems.filter((i) => i.status === "inactive").length,
      totalIDVRange: vehicleIdvs.length,
      syncHealth: Math.round(
        ((allItems.length -
          allItems.filter((i) => i.syncStatus === "pending").length) /
          allItems.length) *
          100
      ),
    };
  }, [makes, models, variants, types, vehicleIdvs]);

  // --- Reset Filters and Selections on View Change ---
  useEffect(() => {
    setGlobalSearch("");
    setStatusFilter("all");
    setMakeFilter("all");
    setModelFilter("all");
    setTypeFilter("all");
    setYearFilter("all");
    setUsageFilter("all");
    setSelectedIds([]);
  }, [currentView]);

  // --- Sync Simulation ---
  const handleBulkSync = async () => {
    if (selectedIds.length === 0) return;
    setIsSyncing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const setterMap = {
      "make-mgmt": setMakes,
      "model-mgmt": setModels,
      "variant-mgmt": setVariants,
      "type-mgmt": setTypes,
      "vehicle-mgmt": setVehicleIdvs,
    };
    const currentSetter = setterMap[currentView];

    if (currentSetter) {
      currentSetter((prev) =>
        prev.map((item) =>
          selectedIds.includes(item.id)
            ? { ...item, syncStatus: "synced" }
            : item
        )
      );
    }

    setIsSyncing(false);
    setSelectedIds([]);
  };

  const handleBulkStatus = (newStatus) => {
    const setterMap = {
      "make-mgmt": setMakes,
      "model-mgmt": setModels,
      "variant-mgmt": setVariants,
      "type-mgmt": setTypes,
      "vehicle-mgmt": setVehicleIdvs,
    };
    const currentSetter = setterMap[currentView];

    if (currentSetter) {
      currentSetter((prev) =>
        prev.map((item) =>
          selectedIds.includes(item.id)
            ? { ...item, status: newStatus, syncStatus: "pending" }
            : item
        )
      );
    }
    setSelectedIds([]);
  };

  // --- Handlers ---
  const handleAddData = (category, data, setData, setModal) => {
    const mapping = data.useDefaultCare
      ? {
          rama: { ...data.defaultMapping },
          ink: { ...data.defaultMapping },
          mtt: { ...data.defaultMapping },
        }
      : { rama: data.rama, ink: data.ink, mtt: data.mtt };

    const entry = {
      id: `${category.slice(0, 3)}${new Date().getTime()}`,
      ...data,
      status: "active",
      syncStatus: "pending",
      careValues: mapping,
    };

    if (category === "make") setMakes([...makes, entry]);
    if (category === "model") setModels([...models, entry]);
    if (category === "variant") setVariants([...variants, entry]);
    if (category === "type") setTypes([...types, entry]);

    setData({ name: "", ...initialMappingState });
    setModal(false);
  };

  const initialCareState = { id: "", valueId: "", description: "" };
  const initialMappingState = {
    useDefaultCare: false,
    defaultMapping: { ...initialCareState },
    rama: { ...initialCareState },
    ink: { ...initialCareState },
    mtt: { ...initialCareState },
  };

  const [newMake, setNewMake] = useState({ name: "", ...initialMappingState });
  const [newModel, setNewModel] = useState({
    name: "",
    makeId: "",
    ...initialMappingState,
  });
  const [newVariant, setNewVariant] = useState({
    name: "",
    modelId: "",
    typeId: "",
    ...initialMappingState,
  });
  const [newType, setNewType] = useState({ name: "", ...initialMappingState });
  const [newIdv, setNewIdv] = useState({
    variantId: "",
    year: new Date().getFullYear(),
    usageType: "unused",
    companies: {
      rama: { min: 0, max: 0 },
      ink: { min: 0, max: 0 },
      mtt: { min: 0, max: 0 },
    },
  });

  const updateNestedCareValue = (id, company, field, value, category) => {
    const setterMap = {
      make: setMakes,
      model: setModels,
      variant: setVariants,
      type: setTypes,
    };
    setterMap[category]((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              syncStatus: "pending",
              careValues: {
                ...item.careValues,
                [company]: { ...item.careValues[company], [field]: value },
              },
            }
          : item
      )
    );
  };

  const updateIDVRange = (id, company, field, value) => {
    setVehicleIdvs((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              syncStatus: "pending",
              companies: {
                ...item.companies,
                [company]: {
                  ...item.companies[company],
                  [field]: parseFloat(value) || 0,
                },
              },
            }
          : item
      )
    );
  };

  const toggleStatus = (id, category) => {
    const setterMap = {
      make: setMakes,
      model: setModels,
      variant: setVariants,
      type: setTypes,
      idv: setVehicleIdvs,
    };
    setterMap[category]((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "active" ? "inactive" : "active",
              syncStatus: "pending",
            }
          : item
      )
    );
  };

  // --- Filtering Logic ---
  const filterData = (data, category) => {
    return data.filter((item) => {
      const matchesSearch = item.name
        ?.toLowerCase()
        .includes(globalSearch.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;

      let matchesContext = true;
      if (category === "model") {
        matchesContext = makeFilter === "all" || item.makeId === makeFilter;
      } else if (category === "variant") {
        matchesContext =
          (modelFilter === "all" || item.modelId === modelFilter) &&
          (typeFilter === "all" || item.typeId === typeFilter);
      }
      return matchesSearch && matchesStatus && matchesContext;
    });
  };

  const handleAddIDV = (e) => {
    e.preventDefault();
    const entry = {
      id: `idv${Date.now()}`,
      ...newIdv,
      status: "active",
      syncStatus: "pending",
    };
    setVehicleIdvs([...vehicleIdvs, entry]);
    setShowAddIDVModal(false);
  };

  const toggleAll = (visibleData) => {
    if (selectedIds.length === visibleData.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(visibleData.map((d) => d.id));
    }
  };

  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };
  const filterIDVs = () => {
    return vehicleIdvs.filter((v) => {
      const variant = variants.find((varItem) => varItem.id === v.variantId);
      const model = models.find((m) => m.id === variant?.modelId);
      const nameMatch =
        variant?.name?.toLowerCase().includes(globalSearch.toLowerCase()) ||
        model?.name?.toLowerCase().includes(globalSearch.toLowerCase());

      const matchesYear =
        yearFilter === "all" || v.year.toString() === yearFilter;
      const matchesUsage = usageFilter === "all" || v.usageType === usageFilter;
      const matchesModel =
        modelFilter === "all" || variant?.modelId === modelFilter;

      return nameMatch && matchesYear && matchesUsage && matchesModel;
    });
  };

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // --- Components ---

  return (
    <div className="min-h-screen bg-slate-50 flex w-full">
      {/* Sidebar */}
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden animate-in fade-in duration-300"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar - Desktop & Mobile */}
      <div
        className={`
        fixed md:static inset-y-0 left-0 w-80 bg-slate-900 text-white p-6 z-50 transition-transform duration-300 ease-in-out border-r border-slate-800
        ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }
      `}
      >
        <SidebarContent
          currentView={currentView}
          setCurrentView={setCurrentView}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      </div>

      {/* Main Container */}
      <div className="flex flex-col h-screen overflow-hidden w-full md:w-[80%]">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Menu size={20} />
            </button>
            <h2 className="text-sm font-bold text-slate-800 capitalize truncate max-w-[150px] sm:max-w-none">
              {currentView.replace("-", " ")}
            </h2>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold border border-emerald-100">
              <Activity size={12} /> Live
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs border border-slate-200">
              AD
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
          {currentView === "dashboard" && (
            <DashboardView
              stats={stats}
              setCurrentView={setCurrentView}
              setShowAddMakeModal={setShowAddMakeModal}
              setShowAddVariantModal={setShowAddVariantModal}
              setShowBulkActionModal={setShowBulkActionModal}
            />
          )}
          {currentView === "make-mgmt" && (
            <GenericTable
              data={makes}
              category="make"
              onAdd={() => setShowAddMakeModal(true)}
              onBulkSync={handleBulkSync}
              onBulkStatus={handleBulkStatus}
              isSyncing={isSyncing}
              setShowBulkActionModal={setShowBulkActionModal}
              toggleStatus={toggleStatus}
              updateNestedCareValue={updateNestedCareValue}
              filterData={filterData}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              globalSearch={globalSearch}
              setGlobalSearch={setGlobalSearch}
            />
          )}
          {currentView === "model-mgmt" && (
            <GenericTable
              data={models}
              category="model"
              onAdd={() => setShowAddModelModal(true)}
              onBulkSync={handleBulkSync}
              onBulkStatus={handleBulkStatus}
              isSyncing={isSyncing}
              setShowBulkActionModal={setShowBulkActionModal}
              toggleStatus={toggleStatus}
              updateNestedCareValue={updateNestedCareValue}
              filterData={filterData}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              globalSearch={globalSearch}
              setGlobalSearch={setGlobalSearch}
            />
          )}
          {currentView === "variant-mgmt" && (
            <GenericTable
              data={variants}
              category="variant"
              onAdd={() => setShowAddVariantModal(true)}
              onBulkSync={handleBulkSync}
              onBulkStatus={handleBulkStatus}
              isSyncing={isSyncing}
              setShowBulkActionModal={setShowBulkActionModal}
              toggleStatus={toggleStatus}
              updateNestedCareValue={updateNestedCareValue}
              filterData={filterData}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              globalSearch={globalSearch}
              setGlobalSearch={setGlobalSearch}
            />
          )}
          {currentView === "type-mgmt" && (
            <GenericTable
              data={types}
              category="type"
              onAdd={() => setShowAddTypeModal(true)}
              onBulkSync={handleBulkSync}
              onBulkStatus={handleBulkStatus}
              isSyncing={isSyncing}
              setShowBulkActionModal={setShowBulkActionModal}
              toggleStatus={toggleStatus}
              updateNestedCareValue={updateNestedCareValue}
              filterData={filterData}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              globalSearch={globalSearch}
              setGlobalSearch={setGlobalSearch}
            />
          )}
          {currentView === "vehicle-mgmt" && (
            <IDVManagementView
              filterIDVs={filterIDVs}
              selectedIds={selectedIds}
              globalSearch={globalSearch}
              setGlobalSearch={setGlobalSearch}
              setShowBulkActionModal={setShowBulkActionModal}
              setShowAddIDVModal={setShowAddIDVModal}
              updateIDVRange={updateIDVRange}
              types={types}
              variants={variants}
              models={models}
              setSelectedIds={setSelectedIds}
              isSyncing={isSyncing}
              toggleAll={toggleAll}
              toggleSelection={toggleSelection}
            />
          )}
          {currentView === "sync" && (
            <div className="flex flex-col items-center justify-center h-full text-slate-400">
              <RefreshCw size={48} className="animate-spin-slow mb-4" />
              <p>Monitoring Partner API Connections...</p>
            </div>
          )}
        </main>
      </div>

      {/* Modals (Minimal set for the demo) */}
      <GenericModal
        isOpen={showAddMakeModal}
        onClose={() => setShowAddMakeModal(false)}
        title="Add New Make"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAddData("make", newMake, setNewMake, setShowAddMakeModal);
          }}
          className="space-y-4"
        >
          <div className="text-left space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase">
              Brand Name
            </label>
            <input
              required
              className="w-full p-3 border border-slate-200 rounded-xl text-sm"
              value={newMake.name}
              onChange={(e) => setNewMake({ ...newMake, name: e.target.value })}
            />
          </div>
          <MappingForm data={newMake} setData={setNewMake} />
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white text-sm font-bold rounded-xl mt-4"
          >
            Create Make Record
          </button>
        </form>
      </GenericModal>

      <GenericModal
        isOpen={showAddModelModal}
        onClose={() => setShowAddModelModal(false)}
        title="Add New Model"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAddData("model", newModel, setNewModel, setShowAddModelModal);
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-3 text-left">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase">
                Parent Make
              </label>
              <select
                required
                className="w-full p-2.5 border border-slate-200 rounded-xl text-sm"
                value={newModel.makeId}
                onChange={(e) =>
                  setNewModel({ ...newModel, makeId: e.target.value })
                }
              >
                <option value="">Select Make</option>
                {makes.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase">
                Model Name
              </label>
              <input
                required
                className="w-full p-2.5 border border-slate-200 rounded-xl text-sm"
                value={newModel.name}
                onChange={(e) =>
                  setNewModel({ ...newModel, name: e.target.value })
                }
              />
            </div>
          </div>
          <MappingForm data={newModel} setData={setNewModel} />
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white text-sm font-bold rounded-xl mt-4"
          >
            Create Model Record
          </button>
        </form>
      </GenericModal>

      <GenericModal
        isOpen={showAddVariantModal}
        onClose={() => setShowAddVariantModal(false)}
        title="Add New Variant"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAddData(
              "variant",
              newVariant,
              setNewVariant,
              setShowAddVariantModal
            );
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-3 text-left">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase">
                Model
              </label>
              <select
                required
                className="w-full p-2.5 border border-slate-200 rounded-xl text-sm"
                value={newVariant.modelId}
                onChange={(e) =>
                  setNewVariant({ ...newVariant, modelId: e.target.value })
                }
              >
                <option value="">Select Model</option>
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase">
                Fuel Type
              </label>
              <select
                required
                className="w-full p-2.5 border border-slate-200 rounded-xl text-sm"
                value={newVariant.typeId}
                onChange={(e) =>
                  setNewVariant({ ...newVariant, typeId: e.target.value })
                }
              >
                <option value="">Select Type</option>
                {types.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-2 space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase">
                Variant Name
              </label>
              <input
                required
                className="w-full p-2.5 border border-slate-200 rounded-xl text-sm"
                value={newVariant.name}
                onChange={(e) =>
                  setNewVariant({ ...newVariant, name: e.target.value })
                }
              />
            </div>
          </div>
          <MappingForm data={newVariant} setData={setNewVariant} />
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white text-sm font-bold rounded-xl mt-4"
          >
            Create Variant Record
          </button>
        </form>
      </GenericModal>

      <GenericModal
        isOpen={showAddTypeModal}
        onClose={() => setShowAddTypeModal(false)}
        title="Add Vehicle Type"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAddData("type", newType, setNewType, setShowAddTypeModal);
          }}
          className="space-y-4"
        >
          <div className="text-left space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase">
              Type Name
            </label>
            <input
              required
              className="w-full p-3 border border-slate-200 rounded-xl text-sm"
              placeholder="e.g. Hybrid"
              value={newType.name}
              onChange={(e) => setNewType({ ...newType, name: e.target.value })}
            />
          </div>
          <MappingForm data={newType} setData={setNewType} />
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white text-sm font-bold rounded-xl mt-4"
          >
            Create Type Record
          </button>
        </form>
      </GenericModal>

      <GenericModal
        isOpen={showAddIDVModal}
        onClose={() => setShowAddIDVModal(false)}
        title="Set Variant IDV Ranges"
      >
        <form onSubmit={handleAddIDV} className="space-y-4">
          <div className="grid grid-cols-2 gap-3 text-left">
            <div className="space-y-1 col-span-2">
              <label className="text-[10px] font-black text-slate-400 uppercase">
                Target Variant
              </label>
              <select
                required
                className="w-full p-2.5 border border-slate-200 rounded-xl text-sm"
                value={newIdv.variantId}
                onChange={(e) =>
                  setNewIdv({ ...newIdv, variantId: e.target.value })
                }
              >
                <option value="">Select Variant</option>
                {variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} ({models.find((m) => m.id === v.modelId)?.name})
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase">
                Manufacturing Year
              </label>
              <input
                type="number"
                className="w-full p-2.5 border border-slate-200 rounded-xl text-sm"
                value={newIdv.year}
                onChange={(e) =>
                  setNewIdv({ ...newIdv, year: parseInt(e.target.value) })
                }
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase">
                Usage Type
              </label>
              <select
                className="w-full p-2.5 border border-slate-200 rounded-xl text-sm"
                value={newIdv.usageType}
                onChange={(e) =>
                  setNewIdv({ ...newIdv, usageType: e.target.value })
                }
              >
                <option value="unused">New (Unused)</option>
                <option value="used">Used (Pre-owned)</option>
              </select>
            </div>
          </div>
          <div className="space-y-3 pt-2">
            {["rama", "ink", "mtt"].map((comp) => (
              <div
                key={comp}
                className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-left"
              >
                <div className="text-[10px] font-black text-slate-500 uppercase mb-2">
                  {comp} IDV Recommendations
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400">
                      Min IDV (₹)
                    </label>
                    <input
                      type="number"
                      className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                      onChange={(e) =>
                        setNewIdv({
                          ...newIdv,
                          companies: {
                            ...newIdv.companies,
                            [comp]: {
                              ...newIdv.companies[comp],
                              min: parseFloat(e.target.value),
                            },
                          },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400">
                      Max IDV (₹)
                    </label>
                    <input
                      type="number"
                      className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                      onChange={(e) =>
                        setNewIdv({
                          ...newIdv,
                          companies: {
                            ...newIdv.companies,
                            [comp]: {
                              ...newIdv.companies[comp],
                              max: parseFloat(e.target.value),
                            },
                          },
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white text-sm font-bold rounded-xl mt-4"
          >
            Save IDV Mapping
          </button>
        </form>
      </GenericModal>

      <GenericModal
        isOpen={showBulkActionModal}
        onClose={() => setShowBulkActionModal(false)}
        title="Bulk Master Management"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center p-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl hover:bg-blue-50 hover:border-blue-200 transition-all group">
              <FileUp
                className="text-slate-400 mb-2 group-hover:text-blue-500"
                size={32}
              />
              <span className="text-sm font-bold text-slate-700">
                Upload CSV
              </span>
              <span className="text-[10px] text-slate-400">
                Import new mappings
              </span>
            </button>
            <button className="flex flex-col items-center justify-center p-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl hover:bg-blue-50 hover:border-blue-200 transition-all group">
              <FileDown
                className="text-slate-400 mb-2 group-hover:text-blue-500"
                size={32}
              />
              <span className="text-sm font-bold text-slate-700">
                Download Template
              </span>
              <span className="text-[10px] text-slate-400">
                Standard mapping format
              </span>
            </button>
          </div>
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 flex gap-3">
            <AlertCircle className="text-amber-500 shrink-0" size={18} />
            <div className="text-left">
              <div className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                Warning
              </div>
              <p className="text-[10px] text-amber-700 leading-relaxed">
                Bulk imports will overwrite existing Care IDs if duplicates are
                found in the file. Ensure your Partner IDs are verified before
                proceeding.
              </p>
            </div>
          </div>
          <button className="w-full py-3 bg-slate-900 text-white text-sm font-bold rounded-xl mt-4 hover:bg-slate-800 transition-colors">
            Start Import Process
          </button>
        </div>
      </GenericModal>
    </div>
  );
};

export default App;
