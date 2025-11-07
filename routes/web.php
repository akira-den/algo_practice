<?php

use App\Http\Controllers\BoardController;
use App\Http\Controllers\Controller;
use App\Http\Controllers\FileController;
use App\Http\Controllers\PersonController;
use App\Models\Person;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Str;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::get('/inertia', function () {
    // return Inertia::render('InertiaHome');
    return Inertia::render('UseContextTest');
});
Route::get('/contexttest', function () {
    return Inertia::render('ContextTest');
});
Route::get('/usereducertest', function () {
    return Inertia::render('UseReducerTest');
});
Route::get('/UseReducerPlusUseContext', function () {
    return Inertia::render('UseReducerPlusUseContext');
});
Route::get('/UseReducerPlusAPI', function () {
    return Inertia::render('UseReducerPlusAPI');
});
Route::get('/customHook', function () {
    return Inertia::render('CustomHook');
});
Route::get('/form', function () {
    return Inertia::render('Form');
});
Route::get('/wrap', function () {
    return Inertia::render('WrapComponent');
});
Route::get('/check', function () {
    return Inertia::render('Check');
});
Route::get('/focus', function () {
    return Inertia::render('FocusInput');
});
Route::get('/doc', function () {
    return Inertia::render('DocTitleUpdateOne');
});



Route::get('idtest', function(){

    $id = Auth::id();
    dd ($id);
    echo "id : " . $id . "<br>";
    
});


Route::get('person', [PersonController::class, 'index']);
Route::get('board', [BoardController::class, 'index']);

Route::get('test', function(){
    // $str = Str::limit('米国防省は1日朝９：００に核兵器を使用したロシアへの攻撃を検討していることを発表しました。', 30, "...<続きを読む>");

    $sentence = '米国防省は1日朝９：００に核兵器を使用したロシアへの攻撃を検討していることを発表しました。';
    $title = str::limit($sentence, 40, "...続きはログインして読んでね♪");
    dd ($title);
});


Route::get('/', function () {
    return view('welcome');
});

Route::get('/index', [controller::class, 'index']);



Route::get('/home', function ()
{
    return view('home');
});
Route::get('/db', function () {
    $users = DB::table('users')->get();
    dd ($users);
    echo "db test";
});

Route::get('/backtest', function(){
    $double = function($a){
        return $a * 2;
    };
    $numbers = range(1,5);
    $new_numbers = array_map($double, $numbers);
    print implode(' ', $new_numbers) . "<br>";


    Class classA {
        public $data1 = 1234;
        public $data2 = "akira";

        public function MyMethod($a){
            return $a * 3;
        }
    }

    $instance = new classA;
    echo ( $instance->MyMethod(5) . "<br>" );

    $dummyData = [
        ["2024/4/1", 6702, 1000, 1015, 997, 1002, 1800000],
        ["2024/4/2", 6702, 1003, 1050, 1003, 1025, 2150000],
        ["2024/4/3", 6702, 1028, 1030, 951, 962, 2090000],
        ["2024/4/4", 6702, 965, 970, 931, 931, 1952000],
        ["2024/4/5", 6702, 925, 985, 899, 985, 2041000],
    ];

    $average = function ($dataArray, $column, $length)
    {
        //指定columnだけの配列を作成
        $col = 100;
        switch ($column) {
            case 'open':
                $col = 2;
                break;
            case 'high':
                $col = 3;
                break;
            case 'low':
                $col = 4;
                break;
            case 'close':
                $col = 5;
                break;
            
            default:
                $col = null;
                break;
        }

        $columnData = array_map( function($row) use($col) { return $row[$col]; }, $dataArray);
        // closeだけの配列取得、成功♪ 4/16/2024
        dd ($columnData);
    };

    $testCallback = function ($bar){
        if ($bar["barNum"] == 3){
            echo "barNum=3! | ";
        } else  {
            echo "■";
        }
    };


    class Stock {
        private $SEC;
        private array $grid;

        private $totalBars;
        private $callback1;

        private int $close = 0;

        function __construct(array $dummyData = ["1900/5/23",1234,1,1,1,1,1000]) {
            $barNum = 0;
            $this->SEC = $dummyData[0][1];
            $this->grid = [];

            foreach ($dummyData as $data) {
                array_push( $this->grid, [
                    "barNum" => $barNum,
                    "date" => $data[0],
                    "SEC" => $data[1],
                    "open" => $data[2],
                    "high" => $data[3],
                    "low" => $data[4],
                    "close" => $data[5],
                    "volume" => $data[6],
                    "indicator" => 0,
                    "show" => false,
                    "strategy" => null,
                ]);
                $barNum ++ ;
            }

            $this->totalBars = $barNum;
            $closes = array_column($this->grid, "close");
            $closes = array_reverse($closes);
            dd ($closes);
        }

        function main() {



        }

        function evalStrategy ($strat1, $strat2) {

            foreach ($this->grid as $bar)
            {
            //このforeachの中でストラテジーへ渡す。
            
                
            }
        }

        function closeCallback ($bar){



            if ($this->close < 1000){
                echo "終値が1000円を割りました | ";
            }
        }

        function showAll($Callback, $closeCallback) {

            echo "date | stock | open | high | low | close | volume <br>";
            foreach ($this->grid as $bar){
                // echo $bar["daily"][0]. " | " . $bar["daily"][1] . " | " . $bar["daily"][2] . " | " . $bar["daily"][3] . " | " . $bar["daily"][4] . " | " . $bar["daily"][5] . " | " . $bar["daily"][6] . " | " ;

                echo $bar["date"]. " | " . $bar["SEC"] . " | " . $bar["open"] . " | " . $bar["high"] . " | " . $bar["low"] . " | " . $bar["close"] . " | " . $bar["volume"] . " | " ;

                $Callback($bar);

                //$this->close = $bar["daily"][5] ;
                $this->close = $bar["close"] ;

                $closeCallback($bar);

                echo "<br>";
            }   
        }

        function Strategy($callback){
            foreach ($this->grid as $bar){            
                $res1 = $callback($bar, "close", 3);
            } 
        }
    }

    $stock = new Stock ($dummyData);
    $stock->showAll($testCallback, [$stock, 'closeCallback']);





});
