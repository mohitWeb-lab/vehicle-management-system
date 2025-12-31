const modelsData = [
  {
    id: "mod1",
    makeId: "m1",
    name: "Camry",
    status: "active",
    syncStatus: "synced",
    careValues: {
      rama: { id: "RM-CAM", valueId: "VC-1", description: "Camry RM" },
      ink: { id: "INK-CAM", valueId: "VC-2", description: "Camry INK" },
      mtt: { id: "MTT-CAM", valueId: "VC-3", description: "Camry MTT" },
    },
  },
  {
    id: "mod2",
    makeId: "m2",
    name: "Civic",
    status: "active",
    syncStatus: "synced",
    careValues: {
      rama: { id: "RM-CIV", valueId: "VC-4", description: "Civic RM" },
      ink: { id: "INK-CIV", valueId: "VC-5", description: "Civic INK" },
      mtt: { id: "MTT-CIV", valueId: "VC-6", description: "Civic MTT" },
    },
  },
];

const typesData = [
  {
    id: "type1",
    name: "Petrol",
    status: "active",
    syncStatus: "synced",
    careValues: {
      rama: { id: "P1", valueId: "P1", description: "Petrol" },
      ink: { id: "P2", valueId: "P2", description: "Petrol" },
      mtt: { id: "P3", valueId: "P3", description: "Petrol" },
    },
  },
  {
    id: "type2",
    name: "Diesel",
    status: "active",
    syncStatus: "synced",
    careValues: {
      rama: { id: "D1", valueId: "D1", description: "Diesel" },
      ink: { id: "D2", valueId: "D2", description: "Diesel" },
      mtt: { id: "D3", valueId: "D3", description: "Diesel" },
    },
  },
];

const variantsData = [
  {
    id: "var1",
    modelId: "mod1",
    typeId: "type1",
    name: "XLE V6",
    status: "active",
    syncStatus: "synced",
    careValues: {
      rama: { id: "V1", valueId: "V1", description: "XLE" },
      ink: { id: "V2", valueId: "V2", description: "XLE" },
      mtt: { id: "V3", valueId: "V3", description: "XLE" },
    },
  },
];
const makesData = [
    {
      id: "m1",
      name: "Toyota",
      status: "active",
      syncStatus: "synced",
      careValues: {
        rama: { id: "RM-01", valueId: "V-100", description: "Toyota RM" },
        ink: { id: "INK-99", valueId: "V-200", description: "Toyota INK" },
        mtt: { id: "MTT-X", valueId: "V-300", description: "Toyota MTT" },
      },
    },
    {
      id: "m2",
      name: "Honda",
      status: "active",
      syncStatus: "pending",
      careValues: {
        rama: { id: "RM-02", valueId: "V-101", description: "Honda RM" },
        ink: { id: "INK-98", valueId: "V-201", description: "Honda INK" },
        mtt: { id: "MTT-Y", valueId: "V-301", description: "Honda MTT" },
      },
    },
    {
      id: "m3",
      name: "Hyundai",
      status: "inactive",
      syncStatus: "synced",
      careValues: {
        rama: { id: "RM-03", valueId: "V-102", description: "Hyundai RM" },
        ink: { id: "INK-97", valueId: "V-202", description: "Hyundai INK" },
        mtt: { id: "MTT-Z", valueId: "V-302", description: "Hyundai MTT" },
      },
    },
  ]

  const vehincleIdvs = [
      {
        id: "idv1",
        variantId: "var1",
        year: 2024,
        usageType: "unused",
        status: "active",
        syncStatus: "synced",
        companies: {
          rama: { min: 2500000, max: 2800000 },
          ink: { min: 2450000, max: 2750000 },
          mtt: { min: 2600000, max: 2900000 },
        },
      },
      {
        id: "idv2",
        variantId: "var1",
        year: 2023,
        usageType: "used",
        status: "active",
        syncStatus: "pending",
        companies: {
          rama: { min: 2200000, max: 2500000 },
          ink: { min: 2150000, max: 2450000 },
          mtt: { min: 2300000, max: 2600000 },
        },
      },
      {
        id: "idv3",
        variantId: "var1",
        year: 2022,
        usageType: "used",
        status: "inactive",
        syncStatus: "synced",
        companies: {
          rama: { min: 2000000, max: 2300000 },
          ink: { min: 1950000, max: 2250000 },
          mtt: { min: 2100000, max: 2400000 },
        },
      }
    ]
export { modelsData, typesData, variantsData , makesData , vehincleIdvs};
