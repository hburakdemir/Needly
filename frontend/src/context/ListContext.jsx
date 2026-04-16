import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState
} from 'react';
import {
  addProductRequest,
  createListRequest,
  getListsRequest,
  toggleProductRequest
} from '../api/lists';

const ListContext = createContext(null);

export function ListProvider({ children }) {
  const [lists, setLists] = useState([]);
  const [summary, setSummary] = useState({
    totalLists: 0,
    completedLists: 0,
    pendingLists: 0,
    totalProducts: 0,
    completedProducts: 0,
    pendingProducts: 0
  }, []);
  const [isLoading, setIsLoading] = useState(false);

  const fetchLists = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await getListsRequest();
      setLists(response.data.data || []);
      setSummary(
        response.data.summary || {
          totalLists: 0,
          completedLists: 0,
          pendingLists: 0,
          totalProducts: 0,
          completedProducts: 0,
          pendingProducts: 0
        }
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createList = useCallback(async ({ name, description }) => {
    await createListRequest({ name, description });
    await fetchLists();
  }, [fetchLists]);

  const addProduct = useCallback(async (listId, name) => {
    await addProductRequest(listId, { name });
    await fetchLists();
  }, [fetchLists]);

  const toggleProduct = useCallback(async (listId, productId) => {
    await toggleProductRequest(listId, productId);
    await fetchLists();
  }, []);

  const value = useMemo(
    () => ({
      lists,
      isLoading,
      fetchLists,
      createList,
      addProduct,
      toggleProduct,
      summary
    }),
    [addProduct, createList, fetchLists, isLoading, lists, summary, toggleProduct]
  );

  return <ListContext.Provider value={value}>{children}</ListContext.Provider>;
}

export function useLists() {
  const context = useContext(ListContext);

  if (!context) {
    throw new Error('useLists must be used within ListProvider.');
  }

  return context;
}
