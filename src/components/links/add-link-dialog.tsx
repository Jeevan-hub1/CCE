
'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle } from 'lucide-react';
import { addInternalLink, type LinkFormState } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

const initialFormState: LinkFormState = {
  message: '',
  success: false,
};

function AddLinkFormFields() {
    const { pending } = useFormStatus();

    return (
        <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="sourceUrl" className="text-right">
                    Source URL
                </Label>
                <Input id="sourceUrl" name="sourceUrl" className="col-span-3" disabled={pending} />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="targetUrl" className="text-right">
                    Target URL
                </Label>
                <Input id="targetUrl" name="targetUrl" className="col-span-3" disabled={pending} />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="anchorText" className="text-right">
                    Anchor Text
                </Label>
                <Input id="anchorText" name="anchorText" className="col-span-3" disabled={pending} />
            </div>
        </div>
    );
}


export function AddLinkDialog() {
  const { toast } = useToast();
  const [state, formAction] = useActionState(addInternalLink, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? 'Success' : 'Error',
        description: state.message,
        variant: state.success ? 'default' : 'destructive',
      });
      if (state.success) {
        formRef.current?.reset();
        // Programmatically click the close button to close the dialog
        closeButtonRef.current?.click();
      }
    }
  }, [state, toast]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="w-4 h-4 mr-2" />
          Add New Link
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Internal Link</DialogTitle>
          <DialogDescription>
            Enter the details for the new internal link. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <form ref={formRef} action={formAction}>
           <AddLinkFormFields />
           <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="secondary">Cancel</Button>
                </DialogClose>
                <Button type="submit">Save Link</Button>
           </DialogFooter>
        </form>
         <DialogClose asChild>
          <button ref={closeButtonRef} className="hidden">Close</button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
