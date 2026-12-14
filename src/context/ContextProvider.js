import { createContext, useEffect, useState } from "react";
import instance from "../utils/Index";

export const BoxProviderContext = createContext();

export const ContextProvider = ({ children }) => {
  const [listDep, setListDep] = useState([]);
  const [listEmp, setListEmp] = useState([]);
  const [listPro, setListPro] = useState([]);
  const [listWork, setListWork] = useState([]);


  useEffect(() => {
    const getData = async () => {
      const resListDep = await instance.get("/departments");
      setListDep(resListDep.data);
      const resListEmp = await instance.get("/employees");
      setListEmp(resListEmp.data);
      const resListPro = await instance.get("/projects");
      setListPro(resListPro.data);
      const resListWork = await instance.get("/workons");
      setListWork(resListWork.data);
    };
    getData();
  }, []);

  return (
    <BoxProviderContext.Provider
      value={{
        listDep, setListDep,
        listEmp, setListEmp,
        listPro, setListPro,
        listWork, setListWork,
      }}
    >
      {children}
    </BoxProviderContext.Provider>
  );
};


