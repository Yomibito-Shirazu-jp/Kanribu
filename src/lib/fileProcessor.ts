export const processFile = async (file: File) => {
  // Logic to process the file:
  // 1. Detect file type (xlsx/csv)
  // 2. Parse the content
  // 3. Infer structure (columns/types)
  // 4. Save entity definition and records (locally or remotely)
  console.log('Processing file:', file.name);
  return { id: 'entity_1', name: file.name.split('.')[0] };
};
