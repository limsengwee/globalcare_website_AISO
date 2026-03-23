import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Download } from "lucide-react";
import fs from 'fs';
import path from 'path';

type FileDetails = {
  name: string;
  type: string;
  size: string;
  updated: string;
  url: string;
};

function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

function getFiles(): FileDetails[] {
  const directoryPath = path.join(process.cwd(), 'public', 'download center');
  try {
    const fileNames = fs.readdirSync(directoryPath);
    return fileNames.map(name => {
      const filePath = path.join(directoryPath, name);
      const stats = fs.statSync(filePath);
      const ext = path.extname(name).replace('.', '').toUpperCase();
      
      return {
        name: name,
        type: ext || 'File',
        size: formatBytes(stats.size),
        updated: stats.mtime.toISOString().split('T')[0],
        url: `/download center/${name}`,
      };
    });
  } catch (error) {
    console.error("Could not read the download center directory:", error);
    return []; // Return an empty array if the directory doesn't exist or there's an error
  }
}

export default function DownloadsPage() {
  const files = getFiles();

  return (
    <div>
       <section className="relative w-full py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Download Center
          </h1>
          <p className="mx-auto max-w-[700px] text-primary-foreground/80 md:text-xl mt-4">
            Brochures, installers, release notes, and more.
          </p>
        </div>
      </section>
      
      <section className="py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
            <div className="border rounded-lg shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[100px]">Type</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Size</TableHead>
                        <TableHead>Updated</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {files.length > 0 ? (
                          files.map((file) => (
                              <TableRow key={file.name}>
                                  <TableCell>
                                      <Badge variant="secondary">{file.type}</Badge>
                                  </TableCell>
                                  <TableCell className="font-medium">{file.name}</TableCell>
                                  <TableCell>{file.size}</TableCell>
                                  <TableCell>{file.updated}</TableCell>
                                  <TableCell className="text-right">
                                      <Button asChild variant="ghost" size="sm">
                                          <Link href={file.url} download>
                                              <Download className="mr-2 h-4 w-4" />
                                              Download
                                          </Link>
                                      </Button>
                                  </TableCell>
                              </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                              No files available for download at the moment.
                            </TableCell>
                          </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
             <p className="text-muted-foreground text-sm mt-4 text-center">
                For the latest product brochures and documentation, please contact your Globalcare representative.
            </p>
        </div>
      </section>
    </div>
  );
}
