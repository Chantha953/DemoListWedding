import { createContext, useState } from "react";
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [isHover, setHover] = useState(false);
  const [isAdd, setAdd] = useState(false);
  const [addMember, setMember] = useState([]);
  const [selectedType, setselectedType] = useState(null);
  const [editingMember, setEditingMember] = useState(null);
  return (
    <AuthContext.Provider
      value={{
        isHover,
        setHover,
        isAdd,
        setAdd,
        addMember,
        setMember,
        selectedType,
        setselectedType,
        editingMember,
        setEditingMember
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
