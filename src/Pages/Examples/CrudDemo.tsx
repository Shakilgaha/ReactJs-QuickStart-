import React, { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../Store/hooks";
import { setHeaderTitle } from "../../Store/Slices/ThemeSlice";
import { addExampleItem, removeExampleItem } from "../../Store/Slices/ExampleSlice";
import { CommonTextField } from "../../Attribute/FormFields/CommonTextField";
import { ShowNotification } from "../../Attribute/Notification/ToastNotification";
import { AddRounded, DeleteRounded, CodeRounded, CheckCircleRounded } from "@mui/icons-material";
import type { ExampleItem } from "../../Types";

const CrudDemo: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.example);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Accommodation");
  const [price, setPrice] = useState("2000");

  useEffect(() => {
    dispatch(setHeaderTitle("CRUD & Component Showcase"));
  }, [dispatch]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      ShowNotification("Item name is required.", "warning");
      return;
    }

    const newItem: ExampleItem = {
      id: "ex-" + Date.now(),
      name: name.trim(),
      category: category.trim(),
      price: Number(price) || 0,
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
    };

    dispatch(addExampleItem(newItem));
    ShowNotification(`Item "${newItem.name}" added successfully!`, "success");
    setName("");
  };

  const handleRemove = (id: string, itemTitle: string) => {
    dispatch(removeExampleItem(id));
    ShowNotification(`Item "${itemTitle}" removed.`, "info");
  };

  return (
    <div className="space-y-6">
      {/* Header explanation */}
      <div className="card space-y-2 border-l-4 border-l-[var(--color-primary-600)]">
        <h3 className="text-xl font-extrabold text-[var(--text-main)] flex items-center gap-2">
          <CodeRounded className="text-[var(--color-primary-600)]" /> Complete Boilerplate Showcase
        </h3>
        <p className="text-sm text-[var(--text-muted)]">
          Demonstrating interactive Redux state management, custom CSS variable styling, component utilities, and toast notifications.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Panel */}
        <div className="card space-y-4 lg:col-span-1">
          <h4 className="text-lg font-bold text-[var(--text-main)]">Add New Record</h4>

          <form onSubmit={handleAddItem} className="space-y-4">
            <CommonTextField
              label="Item / Room Title"
              value={name}
              onChange={(val) => setName(val)}
              placeholder="e.g. Deluxe Room 302"
              required
            />

            <CommonTextField
              label="Category"
              value={category}
              onChange={(val) => setCategory(val)}
              placeholder="e.g. Accommodation / Service"
            />

            <CommonTextField
              label="Price (₹)"
              type="number"
              value={price}
              onChange={(val) => setPrice(val)}
              placeholder="2000"
              isCurrency
            />

            <button type="submit" className="btn btn-primary w-full shadow-md gap-2">
              <AddRounded /> Add Record
            </button>
          </form>
        </div>

        {/* Data List Panel */}
        <div className="card space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-[var(--text-main)]">Items List ({items.length})</h4>
            <span className="badge badge-primary">Live Redux State</span>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-12 text-[var(--text-muted)] border-2 border-dashed border-[var(--border-color)] rounded-xl">
              No records found. Use the form on the left to add items.
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-color)]">
              {items.map((item) => (
                <div key={item.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[var(--text-main)]">{item.name}</span>
                      <span className="badge badge-success flex items-center gap-1">
                        <CheckCircleRounded className="text-[10px]" /> {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">
                      Category: {item.category} • Created: {item.createdAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-extrabold text-base text-[var(--color-primary-600)]">
                      ₹{item.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => handleRemove(item.id, item.name)}
                      className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                      title="Remove Item"
                    >
                      <DeleteRounded fontSize="small" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CrudDemo;
