<?php

class FileController extends Controller
{
    public function phpUpload (Request $request)
    {
        // $file = $request->file('file');
        // $file->move('uploads', $file->getClientOriginalName());

        $temp_file = $_FILES['filetoupload']['tmp_name'];
        $true_file = storage_path('app/uploads/' . basename($_FILES['filetoupload']['name']));

        if (is_uploaded_file($temp_file)){
            if (move_uploaded_file($temp_file, $true_file)){
                echo $true_file . "をアップロードしたよ";
            } else {
                echo "アップロード失敗です";
            }
        } else {
            echo "ファイルが選択されていません。";
        }
    }


    public function upload(Request $request){

        // Laravelでアップロード
        if ($request->hasFile('filetoupload')){
            $file = $request->file('filetoupload');
            $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
            $extension = $file->extension();
 
            $path = $file->storeAs('public', uniqid() . "_" . $originalName . "." .  $extension);
        }

        // 変換方法１
        $items = Storage::allFiles('public');
        $images = [];
        foreach ($items as $item){
            if (preg_match('/\.(jpg|jpeg|png|gif)$/i', $item)) {
                $images[] = Storage::url($item);
            }
        }
        return view ('uploadform')->with('images', $images);

        // 変換方法２
        // 以下の方法だと　画像ファイル以外を排除するのに array_filterなど　もうひと手間かかるので　上記の「Storage::url(ファイル)でパスを変換」がベターなやり方かと。
        $items = Storage::files('public');
        $directory = "public";
        $allFiles = Storage::files($directory);
        $fixedFiles = array_map(function($file){ 
            return str_replace("public/", "storage/", $file);
        }, $allFiles);

        return view ('uploadform')
        ->with('files', $fixedFiles)
        ->with('images', $images);
    }
}