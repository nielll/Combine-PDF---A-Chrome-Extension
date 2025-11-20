import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PDFDocument } from 'pdf-lib';

interface FileItem {
  id: string;
  name: string;
  file: File;
  status: 'Ready' | 'Processing' | 'Error';
  size: number;
  type: string;
}

@Component({
  selector: 'app-pdf-combine',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pdf-combine.component.html',
  styleUrls: []
})
export class PdfCombineComponent {
  files = signal<FileItem[]>([]);
  isDragging = signal(false);
  nextId = signal(1);
  selectedFile = signal<FileItem | null>(null);
  isModalOpen = signal(false);
  pdfPreviewUrl = signal<SafeResourceUrl | null>(null);
  private pdfBlobUrl: string | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  // Computed signal für leere Liste
  isEmpty = computed(() => this.files().length === 0);

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(true);
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);

    const droppedFiles = event.dataTransfer?.files;
    if (droppedFiles) {
      this.handleFiles(Array.from(droppedFiles));
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.handleFiles(Array.from(input.files));
    }
  }

  handleFiles(files: File[]): void {
    const newFiles: FileItem[] = [];
    
    files.forEach(file => {
      if (this.isValidFileType(file)) {
        const fileItem: FileItem = {
          id: `file-${this.nextId()}`,
          name: file.name,
          file: file,
          status: 'Ready',
          size: file.size,
          type: file.type || 'unknown'
        };
        newFiles.push(fileItem);
        this.nextId.update(id => id + 1);
      }
    });

    if (newFiles.length > 0) {
      this.files.update(current => [...current, ...newFiles]);
    }
  }

  isValidFileType(file: File): boolean {
    const validTypes = [
      'application/pdf',
      'image/png',
      'image/jpeg',
      'image/jpg',
      'image/gif',
      'image/webp',
      'text/plain'
    ];
    return validTypes.includes(file.type) || file.name.endsWith('.pdf');
  }

  removeFile(id: string): void {
    this.files.update(files => files.filter(f => f.id !== id));
  }

  moveFileUp(index: number): void {
    if (index > 0) {
      this.files.update(files => {
        const newFiles = [...files];
        const temp = newFiles[index];
        newFiles[index] = newFiles[index - 1];
        newFiles[index - 1] = temp;
        return newFiles;
      });
    }
  }

  moveFileDown(index: number): void {
    const currentFiles = this.files();
    if (index < currentFiles.length - 1) {
      this.files.update(files => {
        const newFiles = [...files];
        const temp = newFiles[index];
        newFiles[index] = newFiles[index + 1];
        newFiles[index + 1] = temp;
        return newFiles;
      });
    }
  }

  async convert(): Promise<void> {
    const currentFiles = this.files();
    if (currentFiles.length === 0) {
      alert('Bitte fügen Sie mindestens eine Datei hinzu.');
      return;
    }

    try {
      const pdfDoc = await PDFDocument.create();

      for (const fileItem of currentFiles) {
        // Update status to Processing
        this.files.update(files => 
          files.map(f => f.id === fileItem.id ? { ...f, status: 'Processing' } : f)
        );
        
        if (fileItem.file.type === 'application/pdf') {
          const arrayBuffer = await fileItem.file.arrayBuffer();
          const pdf = await PDFDocument.load(arrayBuffer);
          const pages = await pdfDoc.copyPages(pdf, pdf.getPageIndices());
          pages.forEach(page => pdfDoc.addPage(page));
        } else if (fileItem.file.type.startsWith('image/')) {
          const arrayBuffer = await fileItem.file.arrayBuffer();
          let image;
          
          if (fileItem.file.type === 'image/png') {
            image = await pdfDoc.embedPng(arrayBuffer);
          } else if (fileItem.file.type === 'image/jpeg' || fileItem.file.type === 'image/jpg') {
            image = await pdfDoc.embedJpg(arrayBuffer);
          } else {
            throw new Error(`Bildtyp ${fileItem.file.type} wird nicht unterstützt`);
          }

          const page = pdfDoc.addPage([image.width, image.height]);
          page.drawImage(image, {
            x: 0,
            y: 0,
            width: image.width,
            height: image.height,
          });
        } else if (fileItem.file.type === 'text/plain') {
          const text = await fileItem.file.text();
          const page = pdfDoc.addPage([612, 792]);
          const fontSize = 12;
          const margin = 50;
          const maxWidth = 512;
          const maxHeight = 692;
          
          page.drawText(text, {
            x: margin,
            y: maxHeight,
            size: fontSize,
            maxWidth: maxWidth,
          });
        }

        // Update status back to Ready
        this.files.update(files => 
          files.map(f => f.id === fileItem.id ? { ...f, status: 'Ready' } : f)
        );
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'combined.pdf';
      link.click();
      URL.revokeObjectURL(url);

      alert('PDF erfolgreich erstellt!');
    } catch (error) {
      console.error('Fehler beim Kombinieren:', error);
      alert('Fehler beim Kombinieren der Dateien: ' + (error as Error).message);
      this.files.update(files => 
        files.map(f => f.status === 'Processing' ? { ...f, status: 'Error' } : f)
      );
    }
  }

  reset(): void {
    this.files.set([]);
    this.nextId.set(1);
    this.closeModal();
  }

  async openFilePreview(file: FileItem, event: Event): Promise<void> {
    // Verhindere, dass Buttons das Event auslösen
    const target = event.target as HTMLElement;
    if (target.tagName === 'BUTTON' || target.closest('button')) {
      return;
    }

    // Nur PDFs anzeigen
    if (file.file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
      return;
    }

    try {
      // Alte URL freigeben falls vorhanden
      if (this.pdfBlobUrl) {
        URL.revokeObjectURL(this.pdfBlobUrl);
      }

      const arrayBuffer = await file.file.arrayBuffer();
      const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      this.pdfBlobUrl = url;
      const safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
      
      this.selectedFile.set(file);
      this.pdfPreviewUrl.set(safeUrl);
      this.isModalOpen.set(true);
    } catch (error) {
      console.error('Fehler beim Öffnen der PDF-Vorschau:', error);
      alert('Fehler beim Öffnen der PDF-Vorschau');
    }
  }

  closeModal(): void {
    if (this.pdfBlobUrl) {
      URL.revokeObjectURL(this.pdfBlobUrl);
      this.pdfBlobUrl = null;
    }
    this.pdfPreviewUrl.set(null);
    this.isModalOpen.set(false);
    this.selectedFile.set(null);
  }
}
