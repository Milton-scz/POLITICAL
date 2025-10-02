"use client";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { IProductFormModalProps } from "./types";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormSchema } from "./constants";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, X } from "lucide-react";

const ProductFormModal = ({
  open,
  onClose,
  storeObjects,
  businessId,
}: IProductFormModalProps) => {
  const [inputValue, setInputValue] = useState("");
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      price: null,
      currency: "",
      description_short: "",
      description_long: "",
      image_url: "",
      categories: [],
    },
  });

  useEffect(() => {
    if (open) {
      console.log("Modal is open");
    }
  }, [open]);

  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    const payload = {
      businessId: businessId,
      type: "producto",
      content: {
        producto: {
          nombre: data.name,
          precio: {
            actual: data.price!,
            moneda: data.currency,
            original: data.price!,
          },
          categoria: data.categories,
          descripcion_corta: data.description_short,
          descripcion_larga: data.description_long,
          imagen_del_producto: data.image_url,
        },
      },
    };
    const response = await storeObjects(payload);
    const isSuccess = response && !response.error;
    if (!isSuccess) {
      toast("Hubo un error al guardar el producto");
      return;
    }

    window.location.href = `/business/${businessId}/products`;
  };

  const addCategory = () => {
    if (!inputValue.trim()) return;
    const current = form.getValues("categories");
    form.setValue("categories", [...current, inputValue.trim()], {
      shouldValidate: true,
    });
    setInputValue("");
  };

  const removeCategory = (index: number) => {
    const current = form.getValues("categories");
    const newCategories = [...current];
    newCategories.splice(index, 1);
    form.setValue("categories", newCategories, { shouldValidate: true });
  };

  return (
    <Dialog open={open} onOpenChange={onClose} modal={true}>
      <DialogContent
        className="sm:max-w-[400px] max-h-[90vh] flex flex-col"
        showCloseButton={false}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader className="shrink-0">
          <DialogTitle>Agregar Producto</DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-1">
          <Form {...form}>
            <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
              {/* Nombre */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre *</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nombre del producto"
                        {...field}
                        className="w-full"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Precio y Moneda en fila responsive */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Precio *</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="0.00"
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(
                              e.target.value === ""
                                ? null
                                : Number(e.target.value)
                            )
                          }
                          className="w-full"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="currency"
                  render={({ field }) => (
                    <FormItem className="min-w-0 flex-1">
                      <FormLabel>Moneda *</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full min-w-0 max-w-full">
                            <SelectValue placeholder="Selecciona" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent
                          className="w-[var(--radix-select-trigger-width)] min-w-[120px]"
                          position="popper"
                          side="bottom"
                          align="start"
                          sideOffset={4}
                        >
                          <SelectItem value="USD">USD - Dólar</SelectItem>
                          <SelectItem value="BS">BS - Boliviano</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Categorías */}
              <FormField
                control={form.control}
                name="categories"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Categoría(s) *</FormLabel>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Escribe una categoría"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addCategory();
                          }
                        }}
                        className="flex-1 min-w-0"
                      />
                      <Button
                        type="button"
                        onClick={addCategory}
                        className="shrink-0"
                      >
                        <Plus size={16} />
                      </Button>
                    </div>
                    {field.value.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {field.value.map((cat, i) => (
                          <div
                            key={i}
                            className="flex items-center bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm max-w-full"
                          >
                            <span className="truncate">{cat}</span>
                            <button
                              type="button"
                              className="ml-2 hover:text-destructive shrink-0"
                              onClick={() => removeCategory(i)}
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Descripción corta */}
              <FormField
                control={form.control}
                name="description_short"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descripción corta</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Breve descripción del producto"
                        className="resize-none w-full"
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Descripción larga */}
              <FormField
                control={form.control}
                name="description_long"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descripción larga</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Descripción detallada del producto"
                        className="resize-none w-full"
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* URL de imagen */}
              <FormField
                control={form.control}
                name="image_url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>URL de imagen</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://ejemplo.com/imagen.jpg"
                        {...field}
                        className="w-full"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>

        <DialogFooter className="shrink-0 mt-4 flex flex-col sm:flex-row justify-end gap-2">
          <DialogClose asChild>
            <Button
              variant="outline"
              onClick={onClose}
              className="w-full sm:w-auto"
            >
              Cancelar
            </Button>
          </DialogClose>
          <Button
            type="submit"
            onClick={form.handleSubmit(onSubmit)}
            className="w-full sm:w-auto"
          >
            Guardar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProductFormModal;
